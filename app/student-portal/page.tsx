
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Profile = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  programme: string | null;
};

type DanceClass = {
  id: string;
  title: string;
  programme: string;
  instructor: string | null;
  schedule: string | null;
  location: string | null;
};

type Attendance = {
  id: string;
  class_date: string;
  status: string;
  notes: string | null;
  student_classes?: { title: string } | null;
};

type Announcement = {
  id: string;
  title: string;
  body: string;
  created_at: string;
  audience_programme?: string | null;
};

const tabs = [
  "Overview",
  "My Profile",
  "My Classes",
  "Timetable",
  "Attendance",
  "Announcements",
  "Fees & Help",
];

const schedules = [
  {
    day: "Thursday",
    programme: "Bharatanatyam",
    batch: "Thursday Batch",
    time: "5:30 PM – 6:15 PM",
  },
  {
    day: "Friday",
    programme: "Mohiniyattam",
    batch: "Friday Batch",
    time: "6:30 PM – 7:00 PM",
  },
  {
    day: "Saturday",
    programme: "Bharatanatyam",
    batch: "Batch 1",
    time: "4:15 PM – 5:00 PM",
  },
  {
    day: "Saturday",
    programme: "Bharatanatyam",
    batch: "Batch 2",
    time: "5:00 PM – 5:45 PM",
  },
  {
    day: "Sunday",
    programme: "Bharatanatyam",
    batch: "Batch 1",
    time: "10:00 AM – 10:45 AM",
  },
  {
    day: "Sunday",
    programme: "Bharatanatyam",
    batch: "Batch 2",
    time: "10:45 AM – 11:30 AM",
  },
];

export default function StudentPortal() {
  const [sessionLoading, setSessionLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("Overview");

  const [profile, setProfile] = useState<Profile | null>(null);
  const [classes, setClasses] = useState<DanceClass[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    let mounted = true;

    const client = supabase;

    if (!client) {
      setError("Supabase configuration is missing. Please contact the academy.");
      setSessionLoading(false);

      return () => {
        mounted = false;
      };
    }

    const loadUserData = async (currentUser: any) => {
      if (!currentUser || !mounted) return;

      setLoading(true);

      try {
        const { data: profileData, error: profileError } = await client
          .from("student_profiles")
          .select("*")
          .eq("id", currentUser.id)
          .maybeSingle();

        if (profileError) throw profileError;

        if (!mounted) return;
        setProfile(profileData);

        const { data: enrolments, error: enrolmentError } = await client
          .from("student_class_enrollments")
          .select("class_id")
          .eq("student_id", currentUser.id);

        if (enrolmentError) throw enrolmentError;

        const classIds = (enrolments || []).map(
          (item: { class_id: string }) => item.class_id
        );

        if (classIds.length > 0) {
          const { data: classData, error: classError } = await client
            .from("student_classes")
            .select("*")
            .in("id", classIds)
            .eq("active", true);

          if (classError) throw classError;

          if (mounted) setClasses(classData || []);
        } else {
          if (mounted) setClasses([]);
        }

        const { data: attendanceData, error: attendanceError } =
          await client
            .from("student_attendance")
            .select("*, student_classes(title)")
            .eq("student_id", currentUser.id)
            .order("class_date", { ascending: false });

        if (attendanceError) throw attendanceError;

        if (mounted) setAttendance(attendanceData || []);

        const { data: announcementData, error: announcementError } =
          await client
            .from("student_announcements")
            .select("*")
            .eq("published", true)
            .order("created_at", { ascending: false });

        if (announcementError) throw announcementError;

        if (mounted) {
          const relevantAnnouncements = (announcementData || []).filter(
            (item: any) =>
              !item.audience_programme ||
              !profileData?.programme ||
              item.audience_programme === profileData.programme
          );

          setAnnouncements(relevantAnnouncements);
        }
      } catch (err) {
        console.error("Unable to load student information:", err);
        if (mounted) {
          setError("Unable to load student information. Please try again.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    const checkSession = async () => {
      try {
        const { data } = await client.auth.getSession();

        if (!mounted) return;

        const currentUser = data.session?.user ?? null;
        setUser(currentUser);

        if (currentUser) {
          await loadUserData(currentUser);
        }
      } catch (err) {
        console.error("Unable to check student session:", err);
      } finally {
        if (mounted) setSessionLoading(false);
      }
    };

    checkSession();

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);

      if (currentUser) {
        loadUserData(currentUser);
      } else {
        setProfile(null);
        setClasses([]);
        setAttendance([]);
        setAnnouncements([]);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    const client = supabase;

    if (!client) {
      setError("Supabase configuration is missing.");
      return;
    }

    setLoading(true);

    try {
      const { error: loginError } =
        await client.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) {
        setError(loginError.message);
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const client = supabase;

    if (!client) {
      setError("Supabase configuration is missing.");
      return;
    }

    const { error: logoutError } = await client.auth.signOut();

    if (logoutError) {
      setError(logoutError.message);
      return;
    }

    setUser(null);
    setProfile(null);
    setClasses([]);
    setAttendance([]);
    setAnnouncements([]);
    setActiveTab("Overview");
  };

  const presentCount = attendance.filter(
    (item) => item.status?.toLowerCase() === "present"
  ).length;

  const attendancePercentage =
    attendance.length > 0
      ? Math.round((presentCount / attendance.length) * 100)
      : 0;

  if (sessionLoading) {
    return (
      <main className="min-h-screen bg-[#f4ebdd] flex items-center justify-center">
        <p className="text-[#571c2b]">Loading student portal...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#f4ebdd] px-5 py-16 flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
          <p className="mb-3 text-center text-sm uppercase tracking-[0.3em] text-[#b28a45]">
            Nrithya Dhama
          </p>

          <h1 className="mb-2 text-center text-3xl font-semibold text-[#571c2b]">
            Student Portal
          </h1>

          <p className="mb-8 text-center text-sm text-[#62564d]">
            Sign in to access your student account.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#292321]">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="w-full rounded-lg border border-[#ddd0bd] px-4 py-3 outline-none focus:border-[#b28a45]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#292321]">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#ddd0bd] px-4 py-3 outline-none focus:border-[#b28a45]"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#571c2b] py-3 font-medium text-white transition hover:bg-[#35111c] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#62564d]">
            Need assistance?{" "}
            <a
              href="mailto:nrithyadhama1010@gmail.com"
              className="font-medium text-[#8a642d] underline"
            >
              Contact the academy
            </a>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4ebdd]">
      <section className="bg-[#571c2b] px-5 py-10 text-white md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[#d6b46a]">
              Nrithya Dhama Temple of Fine Arts
            </p>
            <h1 className="text-3xl font-semibold md:text-4xl">
              Student Portal
            </h1>
            <p className="mt-2 text-sm text-[#f4ebdd]/80">
              Welcome, {profile?.full_name || user.email}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-[#d6b46a] px-5 py-2 text-sm text-[#f4ebdd] transition hover:bg-[#d6b46a] hover:text-[#35111c]"
          >
            Sign Out
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="mb-8 flex gap-2 overflow-x-auto border-b border-[#d8c8b2] pb-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 rounded-lg px-4 py-3 text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-[#571c2b] text-white"
                  : "text-[#571c2b] hover:bg-[#e9ddcb]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading && (
          <p className="mb-5 text-sm text-[#62564d]">
            Updating your information...
          </p>
        )}

        {activeTab === "Overview" && (
          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#571c2b]">
              Welcome to Your Dashboard
            </h2>
            <p className="mb-7 text-[#62564d]">
              Your classes, attendance and academy updates in one place.
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <StatCard title="Enrolled Classes" value={classes.length} />
              <StatCard
                title="Attendance Records"
                value={attendance.length}
              />
              <StatCard
                title="Attendance Percentage"
                value={`${attendancePercentage}%`}
              />
            </div>

            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-[#571c2b]">
                Your Academy
              </h3>
              <p className="leading-7 text-[#62564d]">
                Continue your journey in Indian classical dance through
                Bharatanatyam and Mohiniyattam at Nrithya Dhama Temple of
                Fine Arts.
              </p>
            </div>
          </section>
        )}

        {activeTab === "My Profile" && (
          <section>
            <h2 className="mb-6 text-2xl font-semibold text-[#571c2b]">
              My Profile
            </h2>

            <div className="max-w-2xl rounded-2xl bg-white p-6 shadow-sm">
              <ProfileRow label="Full Name" value={profile?.full_name} />
              <ProfileRow
                label="Email Address"
                value={profile?.email || user.email}
              />
              <ProfileRow label="Phone Number" value={profile?.phone} />
              <ProfileRow label="Programme" value={profile?.programme} />
            </div>
          </section>
        )}

        {activeTab === "My Classes" && (
          <section>
            <h2 className="mb-6 text-2xl font-semibold text-[#571c2b]">
              My Classes
            </h2>

            {classes.length === 0 ? (
              <EmptyMessage message="No active class enrolments are available for your account." />
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {classes.map((danceClass) => (
                  <div
                    key={danceClass.id}
                    className="rounded-2xl border border-[#e5d7c3] bg-white p-6 shadow-sm"
                  >
                    <p className="mb-2 text-xs uppercase tracking-widest text-[#b28a45]">
                      {danceClass.programme}
                    </p>

                    <h3 className="mb-4 text-xl font-semibold text-[#571c2b]">
                      {danceClass.title}
                    </h3>

                    <p className="mb-2 text-sm text-[#62564d]">
                      <strong>Schedule:</strong>{" "}
                      {danceClass.schedule || "Schedule to be announced"}
                    </p>

                    <p className="text-sm text-[#62564d]">
                      <strong>Instructor:</strong>{" "}
                      {danceClass.instructor || "To be confirmed"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "Timetable" && (
          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#571c2b]">
              Class Timetable
            </h2>
            <p className="mb-6 text-[#62564d]">
              Weekly class schedules at Nrithya Dhama.
            </p>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
              <table className="w-full min-w-[600px] text-left">
                <thead className="bg-[#571c2b] text-white">
                  <tr>
                    <th className="p-4">Day</th>
                    <th className="p-4">Programme</th>
                    <th className="p-4">Batch</th>
                    <th className="p-4">Timing</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-[#eee6d9] text-sm text-[#62564d]"
                    >
                      <td className="p-4 font-medium text-[#571c2b]">
                        {item.day}
                      </td>
                      <td className="p-4">{item.programme}</td>
                      <td className="p-4">{item.batch}</td>
                      <td className="p-4">{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === "Attendance" && (
          <section>
            <h2 className="mb-6 text-2xl font-semibold text-[#571c2b]">
              Attendance
            </h2>

            <div className="mb-6 grid gap-5 sm:grid-cols-2">
              <StatCard
                title="Total Attendance Records"
                value={attendance.length}
              />
              <StatCard title="Present" value={presentCount} />
            </div>

            {attendance.length === 0 ? (
              <EmptyMessage message="Your attendance records will appear here." />
            ) : (
              <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="bg-[#571c2b] text-white">
                    <tr>
                      <th className="p-4">Date</th>
                      <th className="p-4">Class</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-[#eee6d9] text-sm text-[#62564d]"
                      >
                        <td className="p-4">
                          {new Date(item.class_date).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </td>
                        <td className="p-4">
                          {item.student_classes?.title || "Dance Class"}
                        </td>
                        <td className="p-4">
                          <span className="rounded-full bg-[#f4ebdd] px-3 py-1 text-xs font-medium text-[#571c2b]">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === "Announcements" && (
          <section>
            <h2 className="mb-6 text-2xl font-semibold text-[#571c2b]">
              Academy Announcements
            </h2>

            {announcements.length === 0 ? (
              <EmptyMessage message="There are no new announcements at the moment." />
            ) : (
              <div className="space-y-4">
                {announcements.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white p-6 shadow-sm"
                  >
                    <p className="mb-2 text-xs text-[#b28a45]">
                      {new Date(item.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <h3 className="mb-3 text-lg font-semibold text-[#571c2b]">
                      {item.title}
                    </h3>
                    <p className="whitespace-pre-line leading-7 text-[#62564d]">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "Fees & Help" && (
          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#571c2b]">
              Fees & Help
            </h2>
            <p className="mb-6 text-[#62564d]">
              Fee information and academy contact details.
            </p>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="mb-2 text-sm text-[#b28a45]">MONTHLY FEE</p>
                <h3 className="text-3xl font-semibold text-[#571c2b]">
                  ₹2,500
                </h3>
                <p className="mt-2 text-sm text-[#62564d]">
                  Monthly programme fee
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="mb-2 text-sm text-[#b28a45]">ADMISSION FEE</p>
                <h3 className="text-3xl font-semibold text-[#571c2b]">
                  ₹1,000
                </h3>
                <p className="mt-2 text-sm text-[#62564d]">
                  One-time admission fee
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-[#571c2b]">
                Trial Classes
              </h3>
              <p className="text-[#62564d]">
                Trial classes are not available.
              </p>
            </div>

            <div className="mt-5 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-[#571c2b]">
                Contact the Academy
              </h3>

              <div className="space-y-3 text-sm text-[#62564d]">
                <p>
                  <strong>Phone:</strong>{" "}
                  <a
                    href="tel:+919741382911"
                    className="text-[#8a642d] underline"
                  >
                    +91 97413 82911
                  </a>
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:nrithyadhama1010@gmail.com"
                    className="break-all text-[#8a642d] underline"
                  >
                    nrithyadhama1010@gmail.com
                  </a>
                </p>
                <p>
                  <strong>Address:</strong> 4th B Main Road, near Maple Suites
                  Service Apartments, HBR Layout 4th Block, Bengaluru,
                  Karnataka 560043, India.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      <footer className="mt-12 bg-[#35111c] px-5 py-6 text-center text-sm text-[#f4ebdd]/75">
        © {new Date().getFullYear()} Nrithya Dhama Temple of Fine Arts
      </footer>
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl border border-[#e5d7c3] bg-white p-6 shadow-sm">
      <p className="mb-3 text-sm text-[#62564d]">{title}</p>
      <p className="text-3xl font-semibold text-[#571c2b]">{value}</p>
    </div>
  );
}

function ProfileRow({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-[#eee6d9] py-4 sm:flex-row sm:justify-between">
      <span className="text-sm text-[#62564d]">{label}</span>
      <span className="break-all text-sm font-medium text-[#571c2b]">
        {value || "Not provided"}
      </span>
    </div>
  );
}

function EmptyMessage({ message }: { message: string }) {
  return (
    <div className="rounded-2xl bg-white p-8 text-center text-[#62564d] shadow-sm">
      {message}
    </div>
  );
}
