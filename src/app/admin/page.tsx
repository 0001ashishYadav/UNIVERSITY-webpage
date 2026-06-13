"use client";

import React, { useState, useEffect } from "react";
import { 
  Building2, Newspaper, Megaphone, Calendar, Users, 
  Trash2, Edit3, Plus, Search, CheckCircle, ArrowUpRight,
  TrendingUp, GraduationCap, Percent, Globe, HelpCircle
} from "lucide-react";
import { toast } from "react-hot-toast";

// Fetch original dummy databases
import { departmentsData as initialDepts } from "@/lib/data/departments";
import { newsData as initialNews } from "@/lib/data/news";
import { eventsData as initialEvents } from "@/lib/data/events";
import { noticesData as initialNotices } from "@/lib/data/notices";
import { placementsData } from "@/lib/data/placements";
import { Button } from "@/components/ui/Button";

// Import Recharts
import { 
  ResponsiveContainer, LineChart, Line, BarChart, Bar,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, PieChart, Pie, Cell, ComposedChart
} from "recharts";

// Mock Data for Charts
const ADMISSIONS_TREND = [
  { year: "2022", students: 18500 },
  { year: "2023", students: 21200 },
  { year: "2024", students: 24800 },
  { year: "2025", students: 28500 },
  { year: "2026", students: 30400 }
];

const DEPT_ENROLLMENT = [
  { name: "CS", students: 220 },
  { name: "Physics", students: 310 },
  { name: "Chemistry", students: 280 },
  { name: "Medicine", students: 135 },
  { name: "Law", students: 580 },
  { name: "Mgmt", students: 190 },
  { name: "Agri", items: 210 }
];

const GENDER_DIVERSITY = [
  { name: "Male", value: 56, color: "#8B0000" },
  { name: "Female", value: 44, color: "#FFD700" }
];

const TRAFFIC_DATA = [
  { day: "Mon", visitors: 4200 },
  { day: "Tue", visitors: 5600 },
  { day: "Wed", visitors: 6100 },
  { day: "Thu", visitors: 5900 },
  { day: "Fri", visitors: 7200 },
  { day: "Sat", visitors: 4800 },
  { day: "Sun", visitors: 3900 }
];

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"analytics" | "departments" | "news" | "events" | "notices">("analytics");

  // Databases states (in-memory simulation)
  const [depts, setDepts] = useState(initialDepts);
  const [news, setNews] = useState(initialNews);
  const [events, setEvents] = useState(initialEvents);
  const [notices, setNotices] = useState(initialNotices);

  // Search/Filters states
  const [searchQuery, setSearchQuery] = useState("");

  // Modal control states
  const [showModal, setShowModal] = useState<"add" | "edit" | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Form states (shared buffer fields)
  const [deptForm, setDeptForm] = useState({ name: "", dean: "", established: "", description: "" });
  const [newsForm, setNewsForm] = useState({ title: "", category: "Academics", author: "", excerpt: "" });
  const [eventForm, setEventForm] = useState({ title: "", date: "", time: "", venue: "", type: "Academic" });
  const [noticeForm, setNoticeForm] = useState({ title: "", category: "general", isUrgent: false });

  useEffect(() => {
    setMounted(true);
  }, []);

  // CRUD handlers
  const handleDelete = (idOrSlug: string, type: "dept" | "news" | "event" | "notice") => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    if (type === "dept") setDepts(depts.filter(d => d.slug !== idOrSlug));
    if (type === "news") setNews(news.filter(n => n.slug !== idOrSlug));
    if (type === "event") setEvents(events.filter(e => e.slug !== idOrSlug));
    if (type === "notice") setNotices(notices.filter(n => n.id !== idOrSlug));

    toast.success("Record deleted successfully.");
  };

  const handleOpenEdit = (item: any, type: "dept" | "news" | "event" | "notice") => {
    setSelectedItem({ ...item, type });
    if (type === "dept") setDeptForm({ name: item.name, dean: item.dean, established: item.established, description: item.description });
    if (type === "news") setNewsForm({ title: item.title, category: item.category, author: item.author, excerpt: item.excerpt });
    if (type === "event") setEventForm({ title: item.title, date: item.date, time: item.time, venue: item.venue, type: item.type });
    if (type === "notice") setNoticeForm({ title: item.title, category: noticeForm.category, isUrgent: !!item.isUrgent });
    
    setShowModal("edit");
  };

  const handleOpenAdd = () => {
    setDeptForm({ name: "", dean: "", established: "", description: "" });
    setNewsForm({ title: "", category: "Academics", author: "Admin Office", excerpt: "" });
    setEventForm({ title: "", date: new Date().toISOString().split("T")[0], time: "10:00 AM", venue: "Swatantrata Bhawan", type: "Academic" });
    setNoticeForm({ title: "", category: "general", isUrgent: false });
    
    setShowModal("add");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (showModal === "add") {
      if (activeTab === "departments") {
        const newDept = {
          slug: deptForm.name.toLowerCase().replace(/ /g, "-"),
          name: deptForm.name,
          dean: deptForm.dean,
          facultyCount: 1,
          programSlugs: [],
          description: deptForm.description,
          image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
          established: deptForm.established
        };
        setDepts([newDept, ...depts]);
      }
      if (activeTab === "news") {
        const newArt = {
          slug: newsForm.title.toLowerCase().replace(/ /g, "-"),
          title: newsForm.title,
          category: newsForm.category as any,
          date: new Date().toISOString().split("T")[0],
          image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
          excerpt: newsForm.excerpt,
          content: newsForm.excerpt,
          author: newsForm.author
        };
        setNews([newArt, ...news]);
      }
      if (activeTab === "events") {
        const newEv = {
          slug: eventForm.title.toLowerCase().replace(/ /g, "-"),
          title: eventForm.title,
          date: eventForm.date,
          time: eventForm.time,
          venue: eventForm.venue,
          type: eventForm.type as any,
          registrationLink: "#",
          description: "Description mock",
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
        };
        setEvents([newEv, ...events]);
      }
      if (activeTab === "notices") {
        const newNotice = {
          id: "not-" + Math.floor(1000 + Math.random() * 9000),
          title: noticeForm.title,
          category: noticeForm.category as any,
          date: new Date().toISOString().split("T")[0],
          attachmentFlag: false,
          url: "#",
          isUrgent: noticeForm.isUrgent
        };
        setNotices([newNotice, ...notices]);
      }
      toast.success("Record created successfully!");
    } else if (showModal === "edit" && selectedItem) {
      if (selectedItem.type === "dept") {
        setDepts(depts.map(d => d.slug === selectedItem.slug ? { ...d, name: deptForm.name, dean: deptForm.dean, established: deptForm.established, description: deptForm.description } : d));
      }
      if (selectedItem.type === "news") {
        setNews(news.map(n => n.slug === selectedItem.slug ? { ...n, title: newsForm.title, category: newsForm.category as any, author: newsForm.author, excerpt: newsForm.excerpt } : n));
      }
      if (selectedItem.type === "event") {
        setEvents(events.map(ev => ev.slug === selectedItem.slug ? { ...ev, title: eventForm.title, date: eventForm.date, time: eventForm.time, venue: eventForm.venue, type: eventForm.type as any } : ev));
      }
      if (selectedItem.type === "notice") {
        setNotices(notices.map(n => n.id === selectedItem.id ? { ...n, title: noticeForm.title, category: noticeForm.category as any, isUrgent: noticeForm.isUrgent } : n));
      }
      toast.success("Record updated successfully!");
    }

    setShowModal(null);
    setSelectedItem(null);
  };

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap border-b border-slate-200 dark:border-slate-800 pb-4">
        {[
          { id: "analytics", label: "Console Analytics", icon: TrendingUp },
          { id: "departments", label: "Departments CRUD", icon: Building2 },
          { id: "news", label: "News CRUD", icon: Newspaper },
          { id: "events", label: "Events CRUD", icon: Calendar },
          { id: "notices", label: "Notices CRUD", icon: Megaphone }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setSearchQuery(""); }}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg border transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-white border-primary shadow-md"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* VIEW 1: ANALYTICS CONSOLE */}
      {activeTab === "analytics" && (
        <div className="space-y-8">
          {/* Quick Metrics grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Total Students", value: "30,400", sub: "+5.8% Growth", icon: Users },
              { label: "Faculties", value: "2,050", sub: "140 Departments", icon: GraduationCap },
              { label: "Admissions Rate", value: "94.5%", sub: "CUET Registered", icon: Percent },
              { label: "Active Traffic", value: "35,700", sub: "Weekly Sessions", icon: Globe }
            ].map((metric, i) => {
              const Icon = metric.icon;
              return (
                <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{metric.label}</span>
                    <Icon className="h-5 w-5 text-primary dark:text-secondary" />
                  </div>
                  <div className="text-2xl font-black text-slate-800 dark:text-white">{metric.value}</div>
                  <div className="text-[10px] font-semibold text-green-600 mt-1">{metric.sub}</div>
                </div>
              );
            })}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chart 1: Admissions trend */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-4">Admissions Growth (5 Years)</h3>
              <div className="h-64">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={ADMISSIONS_TREND}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <Tooltip />
                      <Line type="monotone" dataKey="students" stroke="#8B0000" strokeWidth={3} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full bg-slate-100 rounded animate-pulse" />
                )}
              </div>
            </div>

            {/* Chart 2: Enrollment by Department */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-4">Course Registration by Department</h3>
              <div className="h-64">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DEPT_ENROLLMENT}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <Tooltip />
                      <Bar dataKey="students" fill="#DAA520" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full bg-slate-100 rounded animate-pulse" />
                )}
              </div>
            </div>

            {/* Chart 3: Placement Stats (Bar + Line Combo) */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-4">Placement Averages & Rates</h3>
              <div className="h-64">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={placementsData.yearWiseStats}>
                      <CartesianGrid stroke="#f1f5f9" />
                      <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                      <YAxis yAxisId="left" stroke="#94a3b8" fontSize={11} label={{ value: 'LPA', angle: -90, position: 'insideLeft' }} />
                      <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={11} label={{ value: '% Rate', angle: 90, position: 'insideRight' }} />
                      <Tooltip />
                      <Legend />
                      <Bar yAxisId="left" dataKey="averagePackage" name="Avg Package (LPA)" fill="#8B0000" radius={[4, 4, 0, 0]} />
                      <Line yAxisId="right" type="monotone" dataKey="placementRate" name="Placement Rate (%)" stroke="#DAA520" strokeWidth={2.5} />
                    </ComposedChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full bg-slate-100 rounded animate-pulse" />
                )}
              </div>
            </div>

            {/* Chart 4: Gender Diversity */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-4">Campus Gender Distribution</h3>
              <div className="h-64 flex items-center justify-center">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={GENDER_DIVERSITY}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {GENDER_DIVERSITY.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full bg-slate-100 rounded animate-pulse" />
                )}
              </div>
            </div>
          </div>

          {/* Area Chart: Traffic */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
            <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-4">Website Traffic diagnostics</h3>
            <div className="h-64">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={TRAFFIC_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip />
                    <Area type="monotone" dataKey="visitors" stroke="#8B0000" fill="#8B0000" fillOpacity={0.1} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full bg-slate-100 rounded animate-pulse" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* CRUD VIEWS */}
      {activeTab !== "analytics" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-md space-y-6">
          
          {/* Controls bar */}
          <div className="flex justify-between items-center flex-col sm:flex-row gap-4">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Quick search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-primary text-slate-800 dark:text-white"
              />
            </div>
            
            <Button 
              onClick={handleOpenAdd}
              variant="primary"
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 font-bold text-xs"
            >
              <Plus className="h-4 w-4 text-secondary" /> Add New Record
            </Button>
          </div>

          {/* TABLE DISPLAY FOR DEPARTMENTS */}
          {activeTab === "departments" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                    <th className="p-3">Name</th>
                    <th className="p-3">Dean</th>
                    <th className="p-3">Established</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {depts.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase())).map((d) => (
                    <tr key={d.slug} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/25">
                      <td className="p-3 font-semibold text-slate-800 dark:text-white">{d.name}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-400">{d.dean}</td>
                      <td className="p-3 text-slate-500 font-mono">{d.established}</td>
                      <td className="p-3 text-right flex justify-end gap-2">
                        <button onClick={() => handleOpenEdit(d, "dept")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-primary"><Edit3 className="h-4 w-4" /></button>
                        <button onClick={() => handleDelete(d.slug, "dept")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-red-650"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TABLE DISPLAY FOR NEWS */}
          {activeTab === "news" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                    <th className="p-3">Title</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Author</th>
                    <th className="p-3">Publish Date</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {news.filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase())).map((n) => (
                    <tr key={n.slug} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/25">
                      <td className="p-3 font-semibold text-slate-800 dark:text-white line-clamp-1 max-w-[200px]">{n.title}</td>
                      <td className="p-3"><span className="bg-slate-100 dark:bg-slate-850 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400 font-bold uppercase text-[9px]">{n.category}</span></td>
                      <td className="p-3 text-slate-500">{n.author}</td>
                      <td className="p-3 text-slate-400 font-mono">{n.date}</td>
                      <td className="p-3 text-right flex justify-end gap-2">
                        <button onClick={() => handleOpenEdit(n, "news")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-primary"><Edit3 className="h-4 w-4" /></button>
                        <button onClick={() => handleDelete(n.slug, "news")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-red-650"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TABLE DISPLAY FOR EVENTS */}
          {activeTab === "events" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                    <th className="p-3">Title</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Venue</th>
                    <th className="p-3">Type</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {events.filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase())).map((e) => (
                    <tr key={e.slug} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/25">
                      <td className="p-3 font-semibold text-slate-800 dark:text-white line-clamp-1 max-w-[200px]">{e.title}</td>
                      <td className="p-3 text-slate-550 font-mono">{e.date}</td>
                      <td className="p-3 text-slate-650 dark:text-slate-400 truncate max-w-[150px]">{e.venue}</td>
                      <td className="p-3 text-slate-500">{e.type}</td>
                      <td className="p-3 text-right flex justify-end gap-2">
                        <button onClick={() => handleOpenEdit(e, "event")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-primary"><Edit3 className="h-4 w-4" /></button>
                        <button onClick={() => handleDelete(e.slug, "event")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-red-650"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TABLE DISPLAY FOR NOTICES */}
          {activeTab === "notices" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                    <th className="p-3">Title</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Urgent</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {notices.filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase())).map((n) => (
                    <tr key={n.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/25 animate-in fade-in">
                      <td className="p-3 font-semibold text-slate-800 dark:text-white line-clamp-1 max-w-[250px]">{n.title}</td>
                      <td className="p-3"><span className="capitalize font-bold">{n.category}</span></td>
                      <td className="p-3 text-slate-400 font-mono">{n.date}</td>
                      <td className="p-3">{n.isUrgent ? <span className="bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400 font-bold px-2 py-0.5 rounded text-[8px] uppercase">Urgent</span> : <span className="text-slate-400">-</span>}</td>
                      <td className="p-3 text-right flex justify-end gap-2">
                        <button onClick={() => handleOpenEdit(n, "notice")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 hover:text-primary"><Edit3 className="h-4 w-4" /></button>
                        <button onClick={() => handleDelete(n.id, "notice")} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-red-650"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      )}

      {/* CRUD POPUP EDIT/ADD MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-6 animate-in zoom-in-95 duration-200">
            <h3 className="font-serif font-bold text-lg text-slate-800 dark:text-white mb-4 border-b pb-2 capitalize">
              {showModal} Record ({activeTab})
            </h3>
            
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              
              {/* Department Fields */}
              {activeTab === "departments" && (
                <>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Department Name</label>
                    <input type="text" required value={deptForm.name} onChange={e => setDeptForm({ ...deptForm, name: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Head Dean</label>
                    <input type="text" required value={deptForm.dean} onChange={e => setDeptForm({ ...deptForm, dean: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Year Established</label>
                    <input type="text" required value={deptForm.established} onChange={e => setDeptForm({ ...deptForm, established: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Description</label>
                    <textarea required value={deptForm.description} onChange={e => setDeptForm({ ...deptForm, description: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" rows={3} />
                  </div>
                </>
              )}

              {/* News Fields */}
              {activeTab === "news" && (
                <>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Article Title</label>
                    <input type="text" required value={newsForm.title} onChange={e => setNewsForm({ ...newsForm, title: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Category</label>
                    <select value={newsForm.category} onChange={e => setNewsForm({ ...newsForm, category: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none">
                      {["Academics", "Research", "Campus Life", "Admissions", "Sports"].map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Author</label>
                    <input type="text" required value={newsForm.author} onChange={e => setNewsForm({ ...newsForm, author: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Content / Excerpt</label>
                    <textarea required value={newsForm.excerpt} onChange={e => setNewsForm({ ...newsForm, excerpt: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" rows={3} />
                  </div>
                </>
              )}

              {/* Event Fields */}
              {activeTab === "events" && (
                <>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Event Title</label>
                    <input type="text" required value={eventForm.title} onChange={e => setEventForm({ ...eventForm, title: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Event Date</label>
                    <input type="date" required value={eventForm.date} onChange={e => setEventForm({ ...eventForm, date: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Event Time</label>
                    <input type="text" required value={eventForm.time} onChange={e => setEventForm({ ...eventForm, time: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Venue Location</label>
                    <input type="text" required value={eventForm.venue} onChange={e => setEventForm({ ...eventForm, venue: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                </>
              )}

              {/* Notice Fields */}
              {activeTab === "notices" && (
                <>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Notice Bulletin Title</label>
                    <input type="text" required value={noticeForm.title} onChange={e => setNoticeForm({ ...noticeForm, title: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500">Notice Category</label>
                    <select value={noticeForm.category} onChange={e => setNoticeForm({ ...noticeForm, category: e.target.value as any })} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-lg p-2.5 focus:outline-none">
                      {["general", "exam", "admission"].map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <input type="checkbox" id="urgent" checked={noticeForm.isUrgent} onChange={e => setNoticeForm({ ...noticeForm, isUrgent: e.target.checked })} className="rounded text-primary focus:ring-primary h-4 w-4" />
                    <label htmlFor="urgent" className="font-semibold text-slate-650 cursor-pointer">Mark notice as urgent / alert ticker</label>
                  </div>
                </>
              )}

              {/* Action buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Button type="button" onClick={() => setShowModal(null)} variant="outline" className="px-4 py-2">Cancel</Button>
                <Button type="submit" variant="primary" className="px-4 py-2 font-bold text-white">Save Record</Button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
