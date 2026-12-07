
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

const INSTRUCTOR = "Ms. Raksha and Ms. Keerthi";

const navigation = [
  "Dashboard",
  "Students",
  "Classes",
  "Enrolments",
  "Attendance",
  "Announcements",
  "Enquiries",
  "Academy Information",
];

const schedules = [
  "Schedule to be announced",
  "Thursday, 5:30 PM – 6:15 PM",
  "Friday, 6:30 PM – 7:00 PM",
  "Saturday, 4:15 PM – 5:00 PM",
  "Saturday, 5:00 PM – 5:45 PM",
  "Sunday, 10:00 AM – 10:45 AM",
  "Sunday, 10:45 AM – 11:30 AM",
];

const emptyClass = {
  title: "",
  programme: "Bharatanatyam",
  schedule: "",
  active: true,
};

export default function Admin() {
  const router = useRouter();

  const [section, setSection] = useState("Dashboard");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [adminRole, setAdminRole] = useState("");

  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [enrolments, setEnrolments] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);

  const [search, setSearch] = useState("");

  const [classForm, setClassForm] = useState(emptyClass);
  const [editingClass, setEditingClass] = useState<string | null>(null);

  const [enrolmentForm, setEnrolmentForm] = useState({
    student_id: "",
    class_id: "",
  });

  const [attendanceForm, setAttendanceForm] = useState({
    student_id: "",
    class_id: "",
    class_date: new Date().toISOString().slice(0, 10),
    status: "Present",
  });

  const [announcementForm, setAnnouncementForm] = useState({
    title: "",
    body: "",
    audience_programme: "",
    published: true,
  });

  const db = supabase;

  const refreshData = useCallback(async () => {
    if (!db) return;

    setError("");

    const results = await Promise.all([
      db.from("student_profiles").select("*").order("created_at", { ascending: false }),
      db.from("student_classes").select("*").order("title"),
      db.from("student_class_enrollments").select("*").order("enrolled_at", { ascending: false }),
      db.from("student_attendance").select("*").order("class_date", { ascending: false }),
      db.from("student_announcements").select("*").order("created_at", { ascending: false }),
      db.from("enquiries").select("*").order("created_at", { ascending: false }),
    ]);

    const labels = [
      "Students",
      "Classes",
      "Enrolments",
      "Attendance",
      "Announcements",
      "Enquiries",
    ];

    const failed = results.find((result) => result.error);

    if (failed?.error) {
      setError(failed.error.message);
    }

    setStudents(results[0].data || []);
    setClasses(results[1].data || []);
    setEnrolments(results[2].data || []);
    setAttendance(results[3].data || []);
    setAnnouncements(results[4].data || []);
    setEnquiries(results[5].data || []);
  }, [db]);

  useEffect(() => {
    let active = true;

    async function initialise() {
      if (!db) {
        setError("Supabase is not configured. Check your Supabase client setup.");
        setLoading(false);
        return;
      }

      const {
        data: { user },
        error: authError,
      } = await db.auth.getUser();

      if (!active) return;

      if (authError || !user) {
        router.replace("/admin/login");
        return;
      }

      const { data: staff, error: staffError } = await db
        .from("academy_staff")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!active) return;

      if (staffError || !staff || !["admin", "staff"].includes(staff.role)) {
        setError("You are not authorised to access the academy administration portal.");
        setLoading(false);
        return;
      }

      setAdminRole(staff.role);
      await refreshData();

      if (active) setLoading(false);
    }

    initialise();

    return () => {
      active = false;
    };
  }, [db, router, refreshData]);

  function notify(message: string) {
    setSuccess(message);
    setError("");
  }

  function fail(message: string) {
    setError(message);
    setSuccess("");
  }

  async function logout() {
    await db?.auth.signOut();
    router.replace("/admin/login");
  }

  async function saveClass(event: React.FormEvent) {
    event.preventDefault();
    if (!db) return;

    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      title: classForm.title.trim(),
      programme: classForm.programme,
      instructor: INSTRUCTOR,
      schedule: classForm.schedule.trim() || "Schedule to be announced",
      active: classForm.active,
    };

    const result = editingClass
      ? await db.from("student_classes").update(payload).eq("id", editingClass)
      : await db.from("student_classes").insert([payload]);

    if (result.error) {
      fail(result.error.message);
    } else {
      notify(editingClass ? "Class updated successfully." : "Class added successfully.");
      setClassForm(emptyClass);
      setEditingClass(null);
      await refreshData();
    }

    setSaving(false);
  }

  function editClass(item: any) {
    setEditingClass(item.id);
    setClassForm({
      title: item.title || "",
      programme: item.programme || "Bharatanatyam",
      schedule: item.schedule || "",
      active: item.active,
    });
    setSection("Classes");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggleClass(item: any) {
    if (!db) return;

    const { error } = await db
      .from("student_classes")
      .update({ active: !item.active })
      .eq("id", item.id);

    if (error) fail(error.message);
    else {
      notify(item.active ? "Class deactivated." : "Class activated.");
      await refreshData();
    }
  }

  async function addEnrolment(event: React.FormEvent) {
    event.preventDefault();
    if (!db) return;

    setSaving(true);

    const alreadyEnrolled = enrolments.some(
      (item) =>
        item.student_id === enrolmentForm.student_id &&
        item.class_id === enrolmentForm.class_id
    );

    if (alreadyEnrolled) {
      fail("This student is already enrolled in the selected class.");
      setSaving(false);
      return;
    }

    const { error } = await db
      .from("student_class_enrollments")
      .insert([enrolmentForm]);

    if (error) fail(error.message);
    else {
      notify("Student enrolled successfully.");
      setEnrolmentForm({ student_id: "", class_id: "" });
      await refreshData();
    }

    setSaving(false);
  }

  async function removeEnrolment(id: string) {
    if (!db || !window.confirm("Remove this student enrolment?")) return;

    const { error } = await db
      .from("student_class_enrollments")
      .delete()
      .eq("id", id);

    if (error) fail(error.message);
    else {
      notify("Enrolment removed.");
      await refreshData();
    }
  }

  async function markAttendance(event: React.FormEvent) {
    event.preventDefault();
    if (!db) return;

    setSaving(true);

    const { error } = await db.from("student_attendance").insert([
      {
        student_id: attendanceForm.student_id,
        class_id: attendanceForm.class_id,
        class_date: attendanceForm.class_date,
        status: attendanceForm.status,
      },
    ]);

    if (error) fail(error.message);
    else {
      notify("Attendance recorded successfully.");
      await refreshData();
    }

    setSaving(false);
  }

  async function changeAttendance(id: string, status: string) {
    if (!db) return;

    const { error } = await db
      .from("student_attendance")
      .update({ status })
      .eq("id", id);

    if (error) fail(error.message);
    else {
      notify("Attendance updated.");
      await refreshData();
    }
  }

  async function saveAnnouncement(event: React.FormEvent) {
    event.preventDefault();
    if (!db) return;

    setSaving(true);

    const payload = {
      title: announcementForm.title.trim(),
      body: announcementForm.body.trim(),
      audience_programme: announcementForm.audience_programme || null,
      published: announcementForm.published,
    };

    const { error } = await db
      .from("student_announcements")
      .insert([payload]);

    if (error) fail(error.message);
    else {
      notify("Announcement created successfully.");
      setAnnouncementForm({
        title: "",
        body: "",
        audience_programme: "",
        published: true,
      });
      await refreshData();
    }

    setSaving(false);
  }

  async function toggleAnnouncement(item: any) {
    if (!db) return;

    const { error } = await db
      .from("student_announcements")
      .update({ published: !item.published })
      .eq("id", item.id);

    if (error) fail(error.message);
    else {
      notify(item.published ? "Announcement unpublished." : "Announcement published.");
      await refreshData();
    }
  }

  async function deleteAnnouncement(id: string) {
    if (!db || !window.confirm("Delete this announcement?")) return;

    const { error } = await db
      .from("student_announcements")
      .delete()
      .eq("id", id);

    if (error) fail(error.message);
    else {
      notify("Announcement deleted.");
      await refreshData();
    }
  }

  async function updateEnquiry(id: string | number, status: string) {
    if (!db) return;

    const { error } = await db
      .from("enquiries")
      .update({ status })
      .eq("id", id);

    if (error) fail(error.message);
    else {
      notify("Enquiry status updated.");
      await refreshData();
    }
  }

  const filteredStudents = students.filter((student) =>
    `${student.full_name} ${student.email} ${student.phone || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredEnquiries = enquiries.filter((item) =>
    `${item.name} ${item.email} ${item.programme} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeClasses = classes.filter((item) => item.active);
  const newEnquiries = enquiries.filter((item) => item.status === "New");
  const presentCount = attendance.filter((item) => item.status === "Present").length;

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f4ebdd] flex items-center justify-center">
        <p className="text-[#571c2b]">Loading administration portal...</p>
      </main>
    );
  }

  if (error && !adminRole) {
    return (
      <main className="min-h-screen bg-[#f4ebdd] px-5 py-20">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
          <h1 className="text-2xl font-semibold text-[#571c2b]">
            Admin Access
          </h1>
          <p role="alert" className="mt-4 text-red-700">{error}</p>
          <button
            onClick={logout}
            className="mt-6 bg-[#571c2b] px-5 py-3 text-white"
          >
            Return to Login
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4ebdd]">
      <header className="bg-[#571c2b] px-5 py-8 text-white md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-xs tracking-[.3em] text-[#d6b46a]">
              NRITHYA DHAMA TEMPLE OF FINE ARTS
            </p>
            <h1 className="serif mt-2 text-3xl md:text-4xl">
              Administration Portal
            </h1>
            <p className="mt-2 text-sm text-[#f4ebdd]/75">
              Signed in as {adminRole}
            </p>
          </div>

          <button
            onClick={logout}
            className="border border-[#d6b46a] px-5 py-3 text-sm hover:bg-[#d6b46a] hover:text-[#35111c]"
          >
            SIGN OUT
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-7 md:px-8">
        <nav className="mb-7 flex gap-2 overflow-x-auto border-b border-[#d8c8b2] pb-3">
          {navigation.map((item) => (
            <button
              key={item}
              onClick={() => {
                setSection(item);
                setSearch("");
                setError("");
                setSuccess("");
              }}
              className={`shrink-0 rounded-lg px-4 py-3 text-sm transition ${
                section === item
                  ? "bg-[#571c2b] text-white"
                  : "text-[#571c2b] hover:bg-[#e9ddcb]"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {error && (
          <div role="alert" className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-lg border border-[#b28a45]/40 bg-white p-4 text-sm text-[#571c2b]">
            {success}
          </div>
        )}

        <div className="mb-5 flex justify-end">
          <button
            onClick={refreshData}
            className="border border-[#571c2b] px-4 py-2 text-sm text-[#571c2b] hover:bg-[#571c2b] hover:text-white"
          >
            ↻ Refresh Data
          </button>
        </div>

        {section === "Dashboard" && (
          <section>
            <h2 className="serif mb-2 text-3xl text-[#571c2b]">
              Dashboard Overview
            </h2>
            <p className="mb-7 text-sm text-[#62564d]">
              Manage academy activities and student information.
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat title="Total Students" value={students.length} />
              <Stat title="Active Classes" value={activeClasses.length} />
              <Stat title="Total Enrolments" value={enrolments.length} />
              <Stat title="New Enquiries" value={newEnquiries.length} />
              <Stat title="Attendance Records" value={attendance.length} />
              <Stat title="Present Records" value={presentCount} />
              <Stat title="Announcements" value={announcements.length} />
              <Stat
                title="Published Announcements"
                value={announcements.filter((x) => x.published).length}
              />
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="bg-white p-6 shadow-sm">
                <h3 className="serif mb-4 text-xl text-[#571c2b]">
                  Recent Enquiries
                </h3>
                {enquiries.slice(0, 5).map((item) => (
                  <div key={item.id} className="border-b border-[#eee6d9] py-3">
                    <p className="font-medium text-[#571c2b]">{item.name}</p>
                    <p className="text-sm text-[#62564d]">
                      {item.programme} · {item.status}
                    </p>
                  </div>
                ))}
                {enquiries.length === 0 && (
                  <p className="text-sm text-[#62564d]">No enquiries received.</p>
                )}
              </div>

              <div className="bg-white p-6 shadow-sm">
                <h3 className="serif mb-4 text-xl text-[#571c2b]">
                  Active Classes
                </h3>
                {activeClasses.map((item) => (
                  <div key={item.id} className="border-b border-[#eee6d9] py-3">
                    <p className="font-medium text-[#571c2b]">{item.title}</p>
                    <p className="text-sm text-[#62564d]">{item.schedule}</p>
                  </div>
                ))}
                {activeClasses.length === 0 && (
                  <p className="text-sm text-[#62564d]">No active classes.</p>
                )}
              </div>
            </div>
          </section>
        )}

        {section === "Students" && (
          <section>
            <PageTitle title="Student Management" subtitle="View registered student profiles." />
            <SearchBox value={search} onChange={setSearch} />

            <div className="mt-5 overflow-x-auto bg-white shadow-sm">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-[#571c2b] text-white">
                  <tr>
                    <th className="p-4">Student</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Programme</th>
                    <th className="p-4">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((item) => (
                    <tr key={item.id} className="border-b border-[#eee6d9]">
                      <td className="p-4 font-medium text-[#571c2b]">{item.full_name}</td>
                      <td className="p-4">{item.email}</td>
                      <td className="p-4">{item.phone || "—"}</td>
                      <td className="p-4">{item.programme || "—"}</td>
                      <td className="p-4">
                        {item.joined_on || new Date(item.created_at).toLocaleDateString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredStudents.length === 0 && (
                <p className="p-6 text-sm text-[#62564d]">No students found.</p>
              )}
            </div>
          </section>
        )}

        {section === "Classes" && (
          <section>
            <PageTitle title="Class Management" subtitle="Create and manage academy batches." />

            <form onSubmit={saveClass} className="mb-8 grid gap-4 bg-white p-6 shadow-sm md:grid-cols-2">
              <h3 className="md:col-span-2 text-xl font-semibold text-[#571c2b]">
                {editingClass ? "Edit Class" : "Add New Class"}
              </h3>

              <Field label="Class Name">
                <input
                  required
                  value={classForm.title}
                  onChange={(e) => setClassForm({ ...classForm, title: e.target.value })}
                  placeholder="e.g. Bharatanatyam – Thursday Batch"
                  className="field"
                />
              </Field>

              <Field label="Programme">
                <select
                  value={classForm.programme}
                  onChange={(e) => setClassForm({ ...classForm, programme: e.target.value })}
                  className="field"
                >
                  <option>Bharatanatyam</option>
                  <option>Mohiniyattam</option>
                </select>
              </Field>

              <Field label="Schedule">
                <input
                  list="class-schedules"
                  value={classForm.schedule}
                  onChange={(e) => setClassForm({ ...classForm, schedule: e.target.value })}
                  placeholder="Enter class day and time"
                  className="field"
                />
                <datalist id="class-schedules">
                  {schedules.map((item) => <option key={item} value={item} />)}
                </datalist>
              </Field>

              <Field label="Instructor">
                <input value={INSTRUCTOR} readOnly className="field bg-[#f4ebdd]" />
              </Field>

              <label className="flex items-center gap-2 text-sm text-[#571c2b]">
                <input
                  type="checkbox"
                  checked={classForm.active}
                  onChange={(e) => setClassForm({ ...classForm, active: e.target.checked })}
                />
                Class is active
              </label>

              <div className="flex flex-wrap gap-3 md:col-span-2">
                <button disabled={saving} className="primary-button">
                  {saving ? "Saving..." : editingClass ? "Update Class" : "Add Class"}
                </button>
                {editingClass && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingClass(null);
                      setClassForm(emptyClass);
                    }}
                    className="secondary-button"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="grid gap-4 md:grid-cols-2">
              {classes.map((item) => (
                <article key={item.id} className="bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#b28a45]">
                        {item.programme}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-[#571c2b]">
                        {item.title}
                      </h3>
                    </div>
                    <span className={`text-xs ${item.active ? "text-green-700" : "text-red-700"}`}>
                      {item.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#62564d]">
                    <strong>Schedule:</strong> {item.schedule || "Schedule to be announced"}
                  </p>
                  <p className="mt-2 text-sm text-[#62564d]">
                    <strong>Instructor:</strong> {INSTRUCTOR}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button onClick={() => editClass(item)} className="secondary-button">
                      Edit
                    </button>
                    <button onClick={() => toggleClass(item)} className="secondary-button">
                      {item.active ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {section === "Enrolments" && (
          <section>
            <PageTitle title="Enrolment Management" subtitle="Assign students to active classes." />

            <form onSubmit={addEnrolment} className="mb-8 grid gap-4 bg-white p-6 shadow-sm md:grid-cols-2">
              <Field label="Select Student">
                <select
                  required
                  value={enrolmentForm.student_id}
                  onChange={(e) => setEnrolmentForm({ ...enrolmentForm, student_id: e.target.value })}
                  className="field"
                >
                  <option value="">Choose a student</option>
                  {students.map((item) => (
                    <option key={item.id} value={item.id}>{item.full_name} — {item.email}</option>
                  ))}
                </select>
              </Field>

              <Field label="Select Class">
                <select
                  required
                  value={enrolmentForm.class_id}
                  onChange={(e) => setEnrolmentForm({ ...enrolmentForm, class_id: e.target.value })}
                  className="field"
                >
                  <option value="">Choose a class</option>
                  {activeClasses.map((item) => (
                    <option key={item.id} value={item.id}>{item.title}</option>
                  ))}
                </select>
              </Field>

              <button disabled={saving} className="primary-button md:col-span-2">
                {saving ? "Saving..." : "Enrol Student"}
              </button>
            </form>

            <h3 className="mb-4 text-xl font-semibold text-[#571c2b]">
              Current Enrolments
            </h3>

            <div className="overflow-x-auto bg-white shadow-sm">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#571c2b] text-white">
                  <tr>
                    <th className="p-4">Student</th>
                    <th className="p-4">Class</th>
                    <th className="p-4">Enrolled On</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {enrolments.map((item) => {
                    const student = students.find((x) => x.id === item.student_id);
                    const danceClass = classes.find((x) => x.id === item.class_id);

                    return (
                      <tr key={item.id} className="border-b border-[#eee6d9]">
                        <td className="p-4">{student?.full_name || item.student_id}</td>
                        <td className="p-4">{danceClass?.title || "Class unavailable"}</td>
                        <td className="p-4">
                          {item.enrolled_at ? new Date(item.enrolled_at).toLocaleDateString("en-IN") : "—"}
                        </td>
                        <td className="p-4">
                          <button onClick={() => removeEnrolment(item.id)} className="text-red-700 underline">
                            Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {enrolments.length === 0 && <p className="p-6">No enrolments found.</p>}
            </div>
          </section>
        )}

        {section === "Attendance" && (
          <section>
            <PageTitle title="Attendance Management" subtitle="Record and update student attendance." />

            <form onSubmit={markAttendance} className="mb-8 grid gap-4 bg-white p-6 shadow-sm md:grid-cols-2">
              <Field label="Student">
                <select required value={attendanceForm.student_id} onChange={(e) => setAttendanceForm({ ...attendanceForm, student_id: e.target.value })} className="field">
                  <option value="">Choose a student</option>
                  {students.map((item) => <option key={item.id} value={item.id}>{item.full_name}</option>)}
                </select>
              </Field>

              <Field label="Class">
                <select required value={attendanceForm.class_id} onChange={(e) => setAttendanceForm({ ...attendanceForm, class_id: e.target.value })} className="field">
                  <option value="">Choose a class</option>
                  {activeClasses.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
                </select>
              </Field>

              <Field label="Class Date">
                <input type="date" required value={attendanceForm.class_date} onChange={(e) => setAttendanceForm({ ...attendanceForm, class_date: e.target.value })} className="field" />
              </Field>

              <Field label="Attendance Status">
                <select value={attendanceForm.status} onChange={(e) => setAttendanceForm({ ...attendanceForm, status: e.target.value })} className="field">
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Late</option>
                  <option>Excused</option>
                </select>
              </Field>

              <button disabled={saving} className="primary-button md:col-span-2">
                {saving ? "Saving..." : "Record Attendance"}
              </button>
            </form>

            <h3 className="mb-4 text-xl font-semibold text-[#571c2b]">Attendance Records</h3>

            <div className="overflow-x-auto bg-white shadow-sm">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-[#571c2b] text-white">
                  <tr>
                    <th className="p-4">Student</th>
                    <th className="p-4">Class</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((item) => {
                    const student = students.find((x) => x.id === item.student_id);
                    const danceClass = classes.find((x) => x.id === item.class_id);

                    return (
                      <tr key={item.id} className="border-b border-[#eee6d9]">
                        <td className="p-4">{student?.full_name || item.student_id}</td>
                        <td className="p-4">{danceClass?.title || "Dance Class"}</td>
                        <td className="p-4">{new Date(item.class_date).toLocaleDateString("en-IN")}</td>
                        <td className="p-4">
                          <select value={item.status} onChange={(e) => changeAttendance(item.id, e.target.value)} className="border border-[#c9b99f] bg-white p-2">
                            <option>Present</option>
                            <option>Absent</option>
                            <option>Late</option>
                            <option>Excused</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {attendance.length === 0 && <p className="p-6">No attendance records found.</p>}
            </div>
          </section>
        )}

        {section === "Announcements" && (
          <section>
            <PageTitle title="Announcements" subtitle="Create and publish updates for students." />

            <form onSubmit={saveAnnouncement} className="mb-8 space-y-4 bg-white p-6 shadow-sm">
              <Field label="Announcement Title">
                <input required value={announcementForm.title} onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })} className="field" placeholder="Enter announcement title" />
              </Field>

              <Field label="Announcement Message">
                <textarea required rows={5} value={announcementForm.body} onChange={(e) => setAnnouncementForm({ ...announcementForm, body: e.target.value })} className="field" placeholder="Write your announcement..." />
              </Field>

              <Field label="Audience">
                <select value={announcementForm.audience_programme} onChange={(e) => setAnnouncementForm({ ...announcementForm, audience_programme: e.target.value })} className="field">
                  <option value="">All students</option>
                  <option>Bharatanatyam</option>
                  <option>Mohiniyattam</option>
                </select>
              </Field>

              <label className="flex items-center gap-2 text-sm text-[#571c2b]">
                <input type="checkbox" checked={announcementForm.published} onChange={(e) => setAnnouncementForm({ ...announcementForm, published: e.target.checked })} />
                Publish immediately
              </label>

              <button disabled={saving} className="primary-button">
                {saving ? "Saving..." : "Create Announcement"}
              </button>
            </form>

            <div className="space-y-4">
              {announcements.map((item) => (
                <article key={item.id} className="bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-[#571c2b]">{item.title}</h3>
                      <p className="mt-1 text-xs text-[#8a715d]">
                        {new Date(item.created_at).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <span className="text-sm text-[#8a642d]">
                      {item.published ? "Published" : "Unpublished"}
                    </span>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[#62564d]">{item.body}</p>
                  <p className="mt-3 text-xs text-[#8a715d]">
                    Audience: {item.audience_programme || "All students"}
                  </p>
                  <div className="mt-4 flex gap-3">
                    <button onClick={() => toggleAnnouncement(item)} className="secondary-button">
                      {item.published ? "Unpublish" : "Publish"}
                    </button>
                    <button onClick={() => deleteAnnouncement(item.id)} className="text-sm text-red-700 underline">
                      Delete
                    </button>
                  </div>
                </article>
              ))}
              {announcements.length === 0 && <p>No announcements available.</p>}
            </div>
          </section>
        )}

        {section === "Enquiries" && (
          <section>
            <PageTitle title="Enquiry Management" subtitle="Review admission and programme enquiries." />

            <div className="mb-5 grid gap-4 sm:grid-cols-3">
              <Stat title="Total Enquiries" value={enquiries.length} />
              <Stat title="New Enquiries" value={newEnquiries.length} />
              <Stat title="Contacted / Closed" value={enquiries.filter((x) => x.status !== "New").length} />
            </div>

            <SearchBox value={search} onChange={setSearch} />

            <div className="mt-5 space-y-4">
              {filteredEnquiries.map((item) => (
                <article key={item.id} className="bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-[#571c2b]">{item.name}</h3>
                      <p className="mt-1 text-sm text-[#62564d]">{item.email}</p>
                      {item.phone && <p className="text-sm text-[#62564d]">{item.phone}</p>}
                      <p className="mt-2 text-sm">Programme: {item.programme}</p>
                      {item.message && <p className="mt-3 whitespace-pre-wrap text-sm text-[#62564d]">{item.message}</p>}
                      <p className="mt-3 text-xs text-[#8a715d]">{new Date(item.created_at).toLocaleString("en-IN")}</p>
                    </div>

                    <Field label="Enquiry Status">
                      <select value={item.status || "New"} onChange={(e) => updateEnquiry(item.id, e.target.value)} className="field min-w-[190px]">
                        <option>New</option>
                        <option>Contacted</option>
                        <option>Follow-up Required</option>
                        <option>Admitted</option>
                        <option>Closed</option>
                      </select>
                    </Field>
                  </div>
                </article>
              ))}
              {filteredEnquiries.length === 0 && <p className="text-sm text-[#62564d]">No enquiries found.</p>}
            </div>
          </section>
        )}

        {section === "Academy Information" && (
          <section>
            <PageTitle title="Academy Information" subtitle="Academy programmes, schedules and contact details." />

            <div className="grid gap-5 md:grid-cols-2">
              <InfoCard title="Programmes">
                <p>Bharatanatyam</p>
                <p>Mohiniyattam</p>
                <p className="mt-3 text-sm">Age: 6 years onwards. No upper age limit. Adult batches welcome.</p>
              </InfoCard>

              <InfoCard title="Academy Fees">
                <p>Monthly fee: <strong>₹2,500</strong></p>
                <p>Admission fee: <strong>₹1,000</strong></p>
                <p>Trial classes: Not available</p>
              </InfoCard>

              <InfoCard title="Instructors">
                <p>{INSTRUCTOR}</p>
              </InfoCard>

              <InfoCard title="Contact Details">
                <p>Phone: +91 97413 82911</p>
                <p>Email: nrithyadhama1010@gmail.com</p>
                <p className="mt-3 text-sm">
                  4th B Main Road, near Maple Suites Service Apartments,
                  HBR Layout 4th Block, Bengaluru, Karnataka 560043, India.
                </p>
              </InfoCard>

              <InfoCard title="Weekly Schedule">
                {schedules.slice(1).map((item) => <p key={item}>{item}</p>)}
              </InfoCard>

              <InfoCard title="Academy Links">
                <p>
                  <a className="text-[#8a642d] underline" href="https://www.instagram.com/nrithyadhama_templeof_fine_arts/" target="_blank" rel="noreferrer">Instagram</a>
                </p>
                <p>
                  <a className="text-[#8a642d] underline" href="https://www.facebook.com/Nrithyadhama/about/" target="_blank" rel="noreferrer">Facebook</a>
                </p>
                <p>
                  <a className="text-[#8a642d] underline" href="https://www.youtube.com/@rekharaju4091" target="_blank" rel="noreferrer">YouTube</a>
                </p>
              </InfoCard>
            </div>
          </section>
        )}
      </div>

      <footer className="mt-12 bg-[#35111c] px-5 py-6 text-center text-sm text-[#f4ebdd]/75">
        © {new Date().getFullYear()} Nrithya Dhama Temple of Fine Arts
      </footer>

      <style jsx global>{`
        .field {
          width: 100%;
          border: 1px solid #c9b99f;
          background: white;
          padding: 11px 12px;
          color: #292321;
          outline: none;
        }
        .field:focus {
          border-color: #b28a45;
          box-shadow: 0 0 0 2px rgba(178, 138, 69, 0.15);
        }
        .primary-button {
          background: #571c2b;
          color: white;
          padding: 12px 20px;
          font-size: 14px;
        }
        .primary-button:hover {
          background: #35111c;
        }
        .primary-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .secondary-button {
          border: 1px solid #571c2b;
          color: #571c2b;
          padding: 8px 14px;
          font-size: 13px;
        }
        .secondary-button:hover {
          background: #f4ebdd;
        }
      `}</style>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div className="border border-[#b28a45]/40 bg-white p-5 shadow-sm">
      <p className="text-sm text-[#62564d]">{title}</p>
      <p className="serif mt-2 text-3xl text-[#571c2b]">{value}</p>
    </div>
  );
}

function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-7">
      <h2 className="serif text-3xl text-[#571c2b]">{title}</h2>
      <p className="mt-2 text-sm text-[#62564d]">{subtitle}</p>
    </div>
  );
}

function SearchBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search..."
      className="w-full max-w-md border border-[#c9b99f] bg-white px-4 py-3 text-sm outline-none focus:border-[#b28a45]"
    />
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm text-[#571c2b]">
      <span className="mb-2 block font-medium">{label}</span>
      {children}
    </label>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2 bg-white p-6 text-sm leading-7 text-[#62564d] shadow-sm">
      <h3 className="serif mb-3 text-xl text-[#571c2b]">{title}</h3>
      {children}
    </div>
  );
}
