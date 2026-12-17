import { useState, useEffect, useCallback } from 'react';
import { initialEmployees, getAvatarColor, getInitials } from '../data/mockData';
import { supabase, isSupabaseConfigured } from '../supabaseClient';

// Helper to format Supabase & Postgres errors into friendly user messages
const formatSupabaseError = (err) => {
  if (!err) return 'An unexpected error occurred.';
  const msg = err.message || String(err);

  // Table doesn't exist in Supabase database yet
  if (
    err.code === '42P01' ||
    err.code === 'PGRST205' ||
    msg.includes('schema cache') ||
    msg.includes('relation "public.employees" does not exist') ||
    msg.includes('does not exist')
  ) {
    return 'The "employees" table has not been created in your Supabase database yet. Run the SQL script in your Supabase SQL Editor to enable live cloud persistence.';
  }

  // Duplicate email unique constraint
  if (err.code === '23505' || msg.includes('employees_email_key') || msg.includes('duplicate key')) {
    return 'An employee with this email address already exists. Please use a unique email.';
  }

  // Row Level Security (RLS) denial
  if (err.code === '42501' || msg.includes('row-level security') || msg.includes('violates row-level security policy')) {
    return 'Database permission denied by Row-Level Security (RLS). Please ensure policies from supabase_schema.sql are applied.';
  }

  // Bad API Key
  if (msg.includes('JWT') || msg.includes('apiKey') || msg.includes('Invalid API key')) {
    return 'Invalid Supabase API Key. Please verify your VITE_SUPABASE_PUBLISHABLE_KEY in .env.';
  }

  return msg;
};

export const useEmployees = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Normalize data coming from Supabase or local state
  const normalizeEmployee = (row) => ({
    id: row.id,
    name: row.name || '',
    email: row.email || '',
    phone: row.phone || '',
    department: row.department || '',
    designation: row.designation || row.role || '',
    role: row.designation || row.role || '',
    status: row.status || 'Active',
    salary: Number(row.salary || 0),
    joinDate: row.join_date || row.joinDate || new Date().toISOString().split('T')[0],
    avatar: row.avatar || getInitials(row.name || 'EM'),
    avatarColor: row.avatar_color || row.avatarColor || getAvatarColor(row.name || 'EM'),
  });

  // Fetch employees dynamically from Supabase
  const fetchEmployees = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;

    setLoading(true);
    try {
      const { data, error: fetchErr } = await supabase
        .from('employees')
        .select('*')
        .order('id', { ascending: false });

      if (fetchErr) {
        throw fetchErr;
      }

      setError(null);
      if (data && data.length > 0) {
        setEmployees(data.map(normalizeEmployee));
      } else {
        // Table exists and has 0 records
        setEmployees([]);
      }
    } catch (err) {
      const formatted = formatSupabaseError(err);
      console.warn('[Supabase] Notice on fetching employees:', formatted);
      setError(formatted);
      // Keep demo mock records visible so the user can interact with the app immediately
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured) {
      fetchEmployees();
    }
  }, [fetchEmployees]);

  // Insert helper with column compatibility fallback (designation vs role)
  const insertToSupabase = async (payloadCandidate) => {
    let res = await supabase
      .from('employees')
      .insert([payloadCandidate])
      .select()
      .single();

    if (res.error && res.error.message?.includes('designation')) {
      const fallback = { ...payloadCandidate };
      delete fallback.designation;
      fallback.role = payloadCandidate.designation || payloadCandidate.role;
      res = await supabase.from('employees').insert([fallback]).select().single();
    } else if (res.error && res.error.message?.includes('role')) {
      const fallback = { ...payloadCandidate };
      delete fallback.role;
      fallback.designation = payloadCandidate.designation || payloadCandidate.role;
      res = await supabase.from('employees').insert([fallback]).select().single();
    }

    if (res.error) throw res.error;
    return res.data;
  };

  // Update helper with column compatibility fallback
  const updateToSupabase = async (id, payloadCandidate) => {
    let res = await supabase
      .from('employees')
      .update(payloadCandidate)
      .eq('id', id)
      .select()
      .single();

    if (res.error && res.error.message?.includes('designation')) {
      const fallback = { ...payloadCandidate };
      delete fallback.designation;
      fallback.role = payloadCandidate.designation || payloadCandidate.role;
      res = await supabase.from('employees').update(fallback).eq('id', id).select().single();
    } else if (res.error && res.error.message?.includes('role')) {
      const fallback = { ...payloadCandidate };
      delete fallback.role;
      fallback.designation = payloadCandidate.designation || payloadCandidate.role;
      res = await supabase.from('employees').update(fallback).eq('id', id).select().single();
    }

    if (res.error) throw res.error;
    return res.data;
  };

  // Add Employee Functionality (with automatic local fallback if table not yet created)
  const addEmployee = useCallback(
    async (employeeData) => {
      const avatar = getInitials(employeeData.name);
      const avatarColor = getAvatarColor(employeeData.name);
      const joinDate = employeeData.joinDate || new Date().toISOString().split('T')[0];
      const designation = employeeData.designation || employeeData.role || '';

      if (isSupabaseConfigured && supabase) {
        try {
          const payload = {
            name: employeeData.name.trim(),
            email: employeeData.email.trim().toLowerCase(),
            phone: employeeData.phone?.trim() || null,
            department: employeeData.department,
            designation: designation,
            status: employeeData.status || 'Active',
            salary: Number(employeeData.salary || 0),
            join_date: joinDate,
            avatar,
            avatar_color: avatarColor,
          };

          const insertedRow = await insertToSupabase(payload);
          const created = normalizeEmployee(insertedRow);
          setEmployees((prev) => [created, ...prev]);
          setError(null);
          return created;
        } catch (err) {
          const msg = err.message || String(err);
          // If the table doesn't exist in Supabase yet, save locally so user is never blocked!
          if (
            msg.includes('schema cache') ||
            msg.includes('does not exist') ||
            err.code === '42P01' ||
            err.code === 'PGRST205'
          ) {
            console.warn('[Supabase Notice] Table not created yet. Adding to local state.');
            const localCreated = {
              ...employeeData,
              id: Date.now(),
              name: employeeData.name.trim(),
              email: employeeData.email.trim().toLowerCase(),
              designation,
              role: designation,
              avatar,
              avatarColor,
              joinDate,
            };
            setEmployees((prev) => [localCreated, ...prev]);
            setError('Notice: Table "employees" was not found in Supabase. Record saved locally. Run the SQL schema in Supabase to sync to the cloud.');
            return localCreated;
          }

          const userMsg = formatSupabaseError(err);
          console.error('[Supabase] Insert error:', userMsg);
          setError(userMsg);
          throw new Error(userMsg);
        }
      }

      // Local fallback
      const localNewEmployee = {
        ...employeeData,
        id: Date.now(),
        name: employeeData.name.trim(),
        email: employeeData.email.trim().toLowerCase(),
        designation,
        role: designation,
        avatar,
        avatarColor,
        joinDate,
      };
      setEmployees((prev) => [localNewEmployee, ...prev]);
      return localNewEmployee;
    },
    []
  );

  // Update Employee Functionality
  const updateEmployee = useCallback(
    async (id, employeeData) => {
      const avatar = getInitials(employeeData.name);
      const avatarColor = getAvatarColor(employeeData.name);
      const designation = employeeData.designation || employeeData.role || '';

      if (isSupabaseConfigured && supabase) {
        try {
          const payload = {
            name: employeeData.name.trim(),
            email: employeeData.email.trim().toLowerCase(),
            phone: employeeData.phone?.trim() || null,
            department: employeeData.department,
            designation: designation,
            status: employeeData.status,
            salary: Number(employeeData.salary || 0),
            join_date: employeeData.joinDate,
            avatar,
            avatar_color: avatarColor,
          };

          const updatedRow = await updateToSupabase(id, payload);
          const updated = normalizeEmployee(updatedRow);
          setEmployees((prev) => prev.map((emp) => (emp.id === id ? updated : emp)));
          setError(null);
          return updated;
        } catch (err) {
          const msg = err.message || String(err);
          if (
            msg.includes('schema cache') ||
            msg.includes('does not exist') ||
            err.code === '42P01' ||
            err.code === 'PGRST205'
          ) {
            // Update locally
            setEmployees((prev) =>
              prev.map((emp) =>
                emp.id === id
                  ? {
                      ...emp,
                      ...employeeData,
                      name: employeeData.name.trim(),
                      email: employeeData.email.trim().toLowerCase(),
                      designation,
                      role: designation,
                      avatar,
                      avatarColor,
                    }
                  : emp
              )
            );
            return { id, ...employeeData };
          }

          const userMsg = formatSupabaseError(err);
          console.error('[Supabase] Update error:', userMsg);
          setError(userMsg);
          throw new Error(userMsg);
        }
      }

      // Local state fallback
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === id
            ? {
                ...emp,
                ...employeeData,
                name: employeeData.name.trim(),
                email: employeeData.email.trim().toLowerCase(),
                designation,
                role: designation,
                avatar,
                avatarColor,
              }
            : emp
        )
      );
    },
    []
  );

  // Delete Employee Functionality
  const deleteEmployee = useCallback(
    async (id) => {
      if (isSupabaseConfigured && supabase) {
        try {
          const { error: delErr } = await supabase
            .from('employees')
            .delete()
            .eq('id', id);

          if (delErr) {
            const msg = delErr.message || String(delErr);
            if (
              !msg.includes('schema cache') &&
              !msg.includes('does not exist') &&
              delErr.code !== '42P01' &&
              delErr.code !== 'PGRST205'
            ) {
              throw delErr;
            }
          }
        } catch (err) {
          const userMsg = formatSupabaseError(err);
          console.error('[Supabase] Delete error:', userMsg);
          setError(userMsg);
          throw new Error(userMsg);
        }
      }

      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    },
    []
  );

  // Statistics calculation
  const getStats = useCallback(() => {
    const total = employees.length;
    const active = employees.filter((e) => e.status === 'Active').length;
    const onLeave = employees.filter((e) => e.status === 'On Leave').length;
    const departments = [...new Set(employees.map((e) => e.department))].filter(Boolean).length;
    const avgSalary =
      employees.length > 0
        ? Math.round(employees.reduce((sum, e) => sum + (e.salary || 0), 0) / employees.length)
        : 0;

    const deptBreakdown = employees.reduce((acc, emp) => {
      if (emp.department) {
        acc[emp.department] = (acc[emp.department] || 0) + 1;
      }
      return acc;
    }, {});

    return { total, active, onLeave, departments, avgSalary, deptBreakdown };
  }, [employees]);

  return {
    employees,
    loading,
    error,
    setError,
    isSupabaseConfigured,
    fetchEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    getStats,
  };
};

export default useEmployees;
