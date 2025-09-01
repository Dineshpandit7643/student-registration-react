// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;


// import React, { useState } from "react";

// function App() {
//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
//         🎓 Student Registration System
//       </h1>

//       <div className="grid md:grid-cols-2 gap-6">
//         <StudentManager />
//         <CourseManager />
//         <OfferingsManager />
//         <RegistrationsManager />
//       </div>
//     </div>
//   );
// }

// // ----- Students -----
// function StudentManager() {
//   return (
//     <SimpleCrudList
//       title="Students"
//       singular="student"
//       fields={{ name: "", email: "" }}
//     />
//   );
// }

// // ----- Courses -----
// function CourseManager() {
//   return (
//     <SimpleCrudList
//       title="Courses"
//       singular="course"
//       fields={{ code: "", title: "" }}
//     />
//   );
// }

// // ----- Simple CRUD List -----
// function SimpleCrudList({ title, singular, fields }) {
//   const [items, setItems] = useState([]);
//   const [newItem, setNewItem] = useState(fields);

//   function handleChange(e) {
//     setNewItem({ ...newItem, [e.target.name]: e.target.value });
//   }

//   function addItem() {
//     if (Object.values(newItem).some((v) => v.trim() === "")) {
//       alert("Please fill all fields");
//       return;
//     }
//     setItems([...items, { ...newItem, id: Date.now() }]);
//     setNewItem(fields);
//   }

//   function remove(id) {
//     if (!window.confirm(`Delete this ${singular}?`)) return;
//     setItems(items.filter((item) => item.id !== id));
//   }

//   return (
//     <div className="bg-white p-5 rounded-xl shadow-lg">
//       <h2 className="text-xl font-semibold mb-3 text-gray-700">{title}</h2>

//       <div className="flex flex-wrap gap-2 mb-3">
//         {Object.keys(fields).map((f) => (
//           <input
//             key={f}
//             name={f}
//             value={newItem[f]}
//             onChange={handleChange}
//             placeholder={f}
//             className="border rounded-lg px-3 py-2 flex-1"
//           />
//         ))}
//         <button
//           onClick={addItem}
//           className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
//         >
//           Add {singular}
//         </button>
//       </div>

//       <ul className="space-y-2">
//         {items.map((item) => (
//           <li
//             key={item.id}
//             className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
//           >
//             <span>{Object.values(item).filter((v, i) => i !== 0).join(" - ")}</span>
//             <button
//               onClick={() => remove(item.id)}
//               className="text-red-500 hover:text-red-700"
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // ----- Course Offerings -----
// function OfferingsManager() {
//   const [offerings, setOfferings] = useState([]);
//   const [newOffering, setNewOffering] = useState({
//     course: "",
//     term: "",
//     faculty: "",
//   });

//   function handleChange(e) {
//     setNewOffering({ ...newOffering, [e.target.name]: e.target.value });
//   }

//   function addOffering() {
//     if (
//       !newOffering.course.trim() ||
//       !newOffering.term.trim() ||
//       !newOffering.faculty.trim()
//     ) {
//       alert("Please fill all fields");
//       return;
//     }
//     setOfferings([...offerings, { ...newOffering, id: Date.now() }]);
//     setNewOffering({ course: "", term: "", faculty: "" });
//   }

//   function remove(id) {
//     if (!window.confirm("Delete this course offering?")) return;
//     setOfferings(offerings.filter((o) => o.id !== id));
//   }

//   return (
//     <div className="bg-white p-5 rounded-xl shadow-lg">
//       <h2 className="text-xl font-semibold mb-3 text-gray-700">
//         Course Offerings
//       </h2>
//       <div className="flex flex-wrap gap-2 mb-3">
//         <input
//           name="course"
//           value={newOffering.course}
//           onChange={handleChange}
//           placeholder="Course"
//           className="border rounded-lg px-3 py-2 flex-1"
//         />
//         <input
//           name="term"
//           value={newOffering.term}
//           onChange={handleChange}
//           placeholder="Term"
//           className="border rounded-lg px-3 py-2 flex-1"
//         />
//         <input
//           name="faculty"
//           value={newOffering.faculty}
//           onChange={handleChange}
//           placeholder="Faculty"
//           className="border rounded-lg px-3 py-2 flex-1"
//         />
//         <button
//           onClick={addOffering}
//           className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
//         >
//           Add Offering
//         </button>
//       </div>

//       <ul className="space-y-2">
//         {offerings.map((o) => (
//           <li
//             key={o.id}
//             className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
//           >
//             <span>
//               {o.course} ({o.term}) - {o.faculty}
//             </span>
//             <button
//               onClick={() => remove(o.id)}
//               className="text-red-500 hover:text-red-700"
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // ----- Registrations -----
// function RegistrationsManager() {
//   const [regs, setRegs] = useState([]);
//   const [newReg, setNewReg] = useState({ student: "", offering: "" });

//   function handleChange(e) {
//     setNewReg({ ...newReg, [e.target.name]: e.target.value });
//   }

//   function addReg() {
//     if (!newReg.student.trim() || !newReg.offering.trim()) {
//       alert("Please fill all fields");
//       return;
//     }
//     setRegs([...regs, { ...newReg, id: Date.now() }]);
//     setNewReg({ student: "", offering: "" });
//   }

//   function remove(id) {
//     if (!window.confirm("Remove this registration?")) return;
//     setRegs(regs.filter((r) => r.id !== id));
//   }

//   return (
//     <div className="bg-white p-5 rounded-xl shadow-lg">
//       <h2 className="text-xl font-semibold mb-3 text-gray-700">Registrations</h2>
//       <div className="flex flex-wrap gap-2 mb-3">
//         <input
//           name="student"
//           value={newReg.student}
//           onChange={handleChange}
//           placeholder="Student"
//           className="border rounded-lg px-3 py-2 flex-1"
//         />
//         <input
//           name="offering"
//           value={newReg.offering}
//           onChange={handleChange}
//           placeholder="Offering"
//           className="border rounded-lg px-3 py-2 flex-1"
//         />
//         <button
//           onClick={addReg}
//           className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600"
//         >
//           Register
//         </button>
//       </div>

//       <ul className="space-y-2">
//         {regs.map((r) => (
//           <li
//             key={r.id}
//             className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
//           >
//             <span>
//               {r.student} → {r.offering}
//             </span>
//             <button
//               onClick={() => remove(r.id)}
//               className="text-red-500 hover:text-red-700"
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;





import React, { useEffect, useMemo, useState } from "react";


// Safe uid (fallback if crypto.randomUUID not available)
const uid = () =>
  (typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2));

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LS_KEYS = {
  courseTypes: "sr_course_types",
  courses: "sr_courses",
  offerings: "sr_offerings",
  registrations: "sr_regs",
};

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function saveLS(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

/* ---------- UI Primitives ---------- */
function Card({ title, children, footer, className = "" }) {
  return (
    <div className={`rounded-2xl shadow-md border p-4 bg-white ${className}`}>
      {title && (
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
      )}
      <div>{children}</div>
      {footer && <div className="pt-3 mt-3 border-t">{footer}</div>}
    </div>
  );
}

function TextInput({ label, value, onChange, placeholder, required, error, ...props }) {
  return (
    <label className="block text-sm w-full">
      {label && (
        <span className="text-gray-700">
          {label}
          {required && <span className="text-red-600"> *</span>}
        </span>
      )}
      <input
        className={`mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        {...props}
      />
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </label>
  );
}

function Select({ label, value, onChange, options, placeholder = "Select...", required, error }) {
  return (
    <label className="block text-sm w-full">
      {label && (
        <span className="text-gray-700">
          {label}
          {required && <span className="text-red-600"> *</span>}
        </span>
      )}
      <select
        className={`mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </label>
  );
}

function Button({ children, className = "", variant = "primary", ...props }) {
  const base = "px-3 py-2 rounded-xl text-sm font-medium transition active:scale-[.98]";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    ghost: "bg-transparent hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700",
    neutral: "bg-gray-700 text-white hover:bg-gray-800",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Empty({ title = "Nothing here", subtitle = "Add a new item to get started." }) {
  return (
    <div className="text-center py-8 text-gray-600">
      <div className="text-base font-medium">{title}</div>
      <div className="text-sm">{subtitle}</div>
    </div>
  );
}

/* ---------- Managers (CRUD) ---------- */

function SimpleCrudList({ title, items, setItems, singular, placeholder }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState("");
  const [editName, setEditName] = useState("");

  useEffect(() => saveLS(title === "Course Types" ? LS_KEYS.courseTypes : title === "Courses" ? LS_KEYS.courses : title, items), [items, title]);

  const add = () => {
    const trimmed = name.trim();
    if (!trimmed) return setError(`${singular} name is required.`);
    if (items.some((x) => x.name.toLowerCase() === trimmed.toLowerCase())) return setError(`${singular} already exists.`);
    const next = [...items, { id: uid(), name: trimmed }];
    setItems(next);
    setName("");
    setError("");
  };

  const startEdit = (id) => {
    const it = items.find((x) => x.id === id);
    setEditingId(id);
    setEditName(it?.name ?? "");
  };

  const saveEdit = (id) => {
    const trimmed = editName.trim();
    if (!trimmed) return setError(`${singular} name is required.`);
    if (items.some((x) => x.id !== id && x.name.toLowerCase() === trimmed.toLowerCase()))
      return setError(`${singular} with this name already exists.`);
    setItems(items.map((x) => (x.id === id ? { ...x, name: trimmed } : x)));
    setEditingId("");
    setEditName("");
    setError("");
  };

  const remove = (id) => {
    if (!window.confirm(`Delete this ${singular}?`)) return;
    setItems(items.filter((x) => x.id !== id));
  };

  return (
    <Card title={title}>
      <div className="flex flex-col md:flex-row gap-3 md:items-end">
        <div className="md:flex-1">
          <TextInput label={`New ${singular}`} value={name} onChange={setName} placeholder={placeholder} required error={error} />
        </div>
        <Button onClick={add}>Add {singular}</Button>
      </div>

      <div className="mt-4 overflow-x-auto">
        {items.length === 0 ? (
          <Empty title={`No ${title}`} subtitle={`Add a ${singular.toLowerCase()} above.`} />
        ) : (
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 pr-3">Name</th>
                <th className="py-2 pr-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx) => (
                <tr key={it.id} className="border-b last:border-0">
                  <td className="py-2 pr-3 w-10">{idx + 1}</td>
                  <td className="py-2 pr-3">
                    {editingId === it.id ? (
                      <input className="w-full rounded-lg border border-gray-300 px-2 py-1" value={editName} onChange={(e) => setEditName(e.target.value)} />
                    ) : (
                      <span>{it.name}</span>
                    )}
                  </td>
                  <td className="py-2 pr-3 space-x-2">
                    {editingId === it.id ? (
                      <>
                        <Button variant="primary" onClick={() => saveEdit(it.id)}>Save</Button>
                        <Button variant="ghost" onClick={() => setEditingId("")}>Cancel</Button>
                      </>
                    ) : (
                      <>
                        <Button variant="neutral" onClick={() => startEdit(it.id)}>Edit</Button>
                        <Button variant="danger" onClick={() => remove(it.id)}>Delete</Button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
}

function OfferingsManager({ courseTypes, courses, offerings, setOfferings }) {
  const [courseTypeId, setCourseTypeId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [error, setError] = useState({});

  useEffect(() => saveLS(LS_KEYS.offerings, offerings), [offerings]);

  const add = () => {
    const e = {};
    if (!courseTypeId) e.courseTypeId = "Select course type.";
    if (!courseId) e.courseId = "Select course.";
    if (Object.keys(e).length) return setError(e);
    if (offerings.some((o) => o.courseId === courseId && o.courseTypeId === courseTypeId)) {
      setError({ courseId: "This offering already exists." });
      return;
    }
    setOfferings([...offerings, { id: uid(), courseId, courseTypeId }]);
    setCourseTypeId("");
    setCourseId("");
    setError({});
  };

  const remove = (id) => {
    if (!window.confirm("Delete this course offering?")) return;
    setOfferings(offerings.filter((o) => o.id !== id));
  };

  const label = (o) => {
    const ct = courseTypes.find((x) => x.id === o.courseTypeId)?.name || "?";
    const c = courses.find((x) => x.id === o.courseId)?.name || "?";
    return `${ct} – ${c}`;
  };

  return (
    <Card title="Course Offerings">
      <div className="grid md:grid-cols-3 gap-3 items-end">
        <Select label="Course Type" value={courseTypeId} onChange={setCourseTypeId} options={courseTypes.map((x) => ({ label: x.name, value: x.id }))} required error={error.courseTypeId} />
        <Select label="Course" value={courseId} onChange={setCourseId} options={courses.map((x) => ({ label: x.name, value: x.id }))} required error={error.courseId} />
        <Button onClick={add}>Add Offering</Button>
      </div>

      <div className="mt-4">
        {offerings.length === 0 ? (
          <Empty title="No offerings yet" subtitle="Create one using the form above." />
        ) : (
          <ul className="divide-y">
            {offerings.map((o) => (
              <li key={o.id} className="py-2 flex items-center justify-between">
                <span>{label(o)}</span>
                <Button variant="danger" onClick={() => remove(o.id)}>Delete</Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}

function RegistrationsManager({ courseTypes, courses, offerings, registrations, setRegistrations }) {
  const [filterTypeId, setFilterTypeId] = useState("");
  const [offeringId, setOfferingId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState({});

  useEffect(() => saveLS(LS_KEYS.registrations, registrations), [registrations]);

  const filteredOfferings = useMemo(() => {
    const list = filterTypeId ? offerings.filter((o) => o.courseTypeId === filterTypeId) : offerings;
    return list.map((o) => {
      const ct = courseTypes.find((x) => x.id === o.courseTypeId)?.name || "?";
      const c = courses.find((x) => x.id === o.courseId)?.name || "?";
      return { value: o.id, label: `${ct} – ${c}` };
    });
  }, [filterTypeId, offerings, courseTypes, courses]);

  const addReg = () => {
    const e = {};
    if (!studentName.trim()) e.studentName = "Name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!emailRegex.test(email)) e.email = "Invalid email format.";
    if (!offeringId) e.offeringId = "Select course offering.";
    if (Object.keys(e).length) return setError(e);

    setRegistrations([
      ...registrations,
      { id: uid(), studentName: studentName.trim(), email: email.trim(), offeringId },
    ]);
    setStudentName("");
    setEmail("");
    setOfferingId("");
    setError({});
  };

  const remove = (id) => {
    if (!window.confirm("Remove this registration?")) return;
    setRegistrations(registrations.filter((r) => r.id !== id));
  };

  const regLabel = (r) => {
    const o = offerings.find((x) => x.id === r.offeringId);
    const ct = courseTypes.find((x) => x.id === o?.courseTypeId)?.name || "?";
    const c = courses.find((x) => x.id === o?.courseId)?.name || "?";
    return `${ct} – ${c}`;
  };

  return (
    <Card title="Student Registrations">
      <div className="grid md:grid-cols-4 gap-3 items-end">
        <Select label="Filter by Course Type" value={filterTypeId} onChange={(v) => { setFilterTypeId(v); setOfferingId(""); }} options={courseTypes.map((x) => ({ label: x.name, value: x.id }))} placeholder="All types" />
        <Select label="Course Offering" value={offeringId} onChange={setOfferingId} options={filteredOfferings} placeholder={filteredOfferings.length ? "Select offering" : "No offerings"} required error={error.offeringId} />
        <TextInput label="Student Name" value={studentName} onChange={setStudentName} placeholder="e.g., Dinesh Pandit" required error={error.studentName} />
        <TextInput label="Email" type="email" value={email} onChange={setEmail} placeholder="e.g., dinesh@gmail.com" required error={error.email} />
      </div>

      <div className="mt-3">
        <Button onClick={addReg}>Register Student</Button>
      </div>

      <div className="mt-4 overflow-x-auto">
        {registrations.length === 0 ? (
          <Empty title="No registrations yet" subtitle="Add one using the form above." />
        ) : (
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 pr-3">Student</th>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">Offering</th>
                <th className="py-2 pr-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((r, idx) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="py-2 pr-3 w-10">{idx + 1}</td>
                  <td className="py-2 pr-3">{r.studentName}</td>
                  <td className="py-2 pr-3">{r.email}</td>
                  <td className="py-2 pr-3">{regLabel(r)}</td>
                  <td className="py-2 pr-3">
                    <Button variant="danger" onClick={() => remove(r.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
}

/* ---------- Main App (w/ tabs + seed data) ---------- */
export default function App() {
  // Seed defaults if empty
  const seedTypes = [
    { id: uid(), name: "Individual" },
    { id: uid(), name: "Group" },
    { id: uid(), name: "Special" },
  ];
  const seedCourses = [
    { id: uid(), name: "Computer Science" },
    { id: uid(), name: "Information Technology" },
    { id: uid(), name: "Data Science" },
  ];

  const [courseTypes, setCourseTypes] = useState(() => loadLS(LS_KEYS.courseTypes, seedTypes));
  const [courses, setCourses] = useState(() => loadLS(LS_KEYS.courses, seedCourses));
  const [offerings, setOfferings] = useState(() => loadLS(LS_KEYS.offerings, []));
  const [registrations, setRegistrations] = useState(() => loadLS(LS_KEYS.registrations, []));

  // Persist Course Types & Courses when changed
  useEffect(() => saveLS(LS_KEYS.courseTypes, courseTypes), [courseTypes]);
  useEffect(() => saveLS(LS_KEYS.courses, courses), [courses]);

  // When deleting a Course/CourseType, cascade delete orphan offerings & registrations
  useEffect(() => {
    const validOfferingIds = new Set(
      offerings
        .filter((o) => courseTypes.some((ct) => ct.id === o.courseTypeId) && courses.some((c) => c.id === o.courseId))
        .map((o) => o.id)
    );
    const prunedOfferings = offerings.filter((o) => validOfferingIds.has(o.id));
    if (prunedOfferings.length !== offerings.length) setOfferings(prunedOfferings);

    const prunedRegs = registrations.filter((r) => validOfferingIds.has(r.offeringId));
    if (prunedRegs.length !== registrations.length) setRegistrations(prunedRegs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseTypes, courses]);

  const [activeTab, setActiveTab] = useState("registrations");

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-2 items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold">Student Registration System</h1>
          <nav className="flex gap-2">
            {[
              { id: "registrations", label: "Registrations" },
              { id: "offerings", label: "Course Offerings" },
              { id: "courses", label: "Courses" },
              { id: "types", label: "Course Types" },
            ].map((t) => (
              <Button key={t.id} variant={activeTab === t.id ? "primary" : "ghost"} onClick={() => setActiveTab(t.id)}>
                {t.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 grid gap-4">
        {activeTab === "types" && (
          <SimpleCrudList title="Course Types" items={courseTypes} setItems={setCourseTypes} singular="Course Type" placeholder="e.g., Individual" />
        )}

        {activeTab === "courses" && (
          <SimpleCrudList title="Courses" items={courses} setItems={setCourses} singular="Course" placeholder="e.g., Hindi" />
        )}

        {activeTab === "offerings" && (
          <OfferingsManager courseTypes={courseTypes} courses={courses} offerings={offerings} setOfferings={setOfferings} />
        )}

        {activeTab === "registrations" && (
          <RegistrationsManager courseTypes={courseTypes} courses={courses} offerings={offerings} registrations={registrations} setRegistrations={setRegistrations} />
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-4 pb-10 text-center text-xs text-gray-500">
        <p>Frontend-Project</p>
      </footer>
    </div>
  );
}
