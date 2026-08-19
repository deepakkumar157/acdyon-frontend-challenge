import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FolderGit2,
  CheckSquare,
  Rocket,
  Activity,
  Settings,
  Search,
  Plus,
  GitBranch,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

const INITIAL_TASKS = [
  { id: 1, title: 'Implement OAuth2 PKCE token refresh logic', project: 'auth-service', priority: 'High', status: 'In Review', done: false, time: '2h ago' },
  { id: 2, title: 'Optimize PostgreSQL query index on workspace_events', project: 'api-gateway', priority: 'Medium', status: 'In Progress', done: false, time: '4h ago' },
  { id: 3, title: 'Configure OpenTelemetry distributed tracing header', project: 'event-pipeline', priority: 'High', status: 'Completed', done: true, time: '1d ago' },
  { id: 4, title: 'Add dark/light theme token sync to UI system', project: 'web-dashboard', priority: 'Low', status: 'In Progress', done: false, time: 'Yesterday' },
];

const DEMO_PROJECTS = [
  { name: 'api-gateway', repo: 'devflow/api-gateway', branch: 'main', progress: 85, status: 'Active', updated: '12m ago', color: 'bg-emerald-500' },
  { name: 'web-dashboard', repo: 'devflow/web-ui', branch: 'feature/v1-launch', progress: 92, status: 'Active', updated: '45m ago', color: 'bg-blue-500' },
  { name: 'auth-service', repo: 'devflow/auth-service', branch: 'main', progress: 68, status: 'Active', updated: '2h ago', color: 'bg-indigo-500' },
  { name: 'event-pipeline', repo: 'devflow/events', branch: 'main', progress: 40, status: 'Building', updated: '3h ago', color: 'bg-amber-500' },
];

const DEMO_DEPLOYMENTS = [
  { env: 'Production', target: 'prod-us-east-1', status: 'Passed', commit: '8f92a1c', msg: 'Merge PR #142: Rate limit middleware', time: '4m ago', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { env: 'Staging', target: 'staging-eu-west', status: 'Deploying', commit: 'b412e09', msg: 'Update TLS certificate bundle', time: '1m ago', badge: 'bg-blue-100 text-blue-800 border-blue-200 animate-pulse' },
  { env: 'Preview', target: 'pr-184.devflow.app', status: 'Passed', commit: 'c701d9f', msg: 'Refactor navbar mobile drawer', time: '22m ago', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { env: 'Production', target: 'prod-us-west-2', status: 'Passed', commit: '8f92a1c', msg: 'Merge PR #142: Rate limit middleware', time: '1h ago', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
];

const DEMO_ACTIVITIES = [
  { user: 'Alex Chen', action: 'merged pull request #142', target: 'api-gateway', time: '12m ago' },
  { user: 'Sarah Jenkins', action: 'triggered production build', target: 'prod-us-east-1', time: '45m ago' },
  { user: 'Alex Chen', action: 'closed task: PKCE auth spec', target: 'auth-service', time: '2h ago' },
  { user: 'System Bot', action: 'completed automated security audit', target: 'workspace-wide', time: '4h ago' },
];

const SIDEBAR_NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderGit2, count: 4 },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, count: 18 },
  { id: 'deployments', label: 'Deployments', icon: Rocket, count: 6 },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function DashboardPreview({ activeTabOverride, onSelectTab }) {
  const [activeSidebar, setActiveSidebar] = useState(activeTabOverride || 'overview');
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const activeTab = activeTabOverride || activeSidebar;

  const handleTabChange = (tabId) => {
    setActiveSidebar(tabId);
    if (onSelectTab) onSelectTab(tabId);
  };

  // Dynamic stat card metrics based on interactive tasks
  const completedTaskCount = 13 + tasks.filter((t) => t.done).length;
  const completedTaskPct = Math.round((completedTaskCount / 18) * 100);

  return (
    <section id="product" className="py-16 md:py-24 bg-slate-100/70 border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-semibold mb-3">
            <span>DEMO WORKSPACE PREVIEW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The DevFlow Workspace
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Experience how DevFlow consolidates your software development lifecycle into a calm, unified UI.
          </p>
        </div>

        {/* MOCKUP CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl border border-slate-300/80 overflow-hidden"
        >
          {/* Mockup Window Top Header Bar */}
          <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/90" />
              <div className="w-3 h-3 rounded-full bg-amber-500/90" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/90" />
              <span className="ml-2 text-xs font-mono text-slate-400 hidden sm:inline">
                devflow.internal/demo-workspace/alex-chen
              </span>
            </div>
            <div className="flex items-center space-x-3 text-xs text-slate-400">
              <span className="flex items-center space-x-1.5 bg-slate-800/90 px-2.5 py-1 rounded text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>All services operational</span>
              </span>
              <span className="font-mono text-slate-500 hidden md:inline">v1.0.4-prod</span>
            </div>
          </div>

          {/* APP BODY (Sidebar + Main Content Grid) */}
          <div className="flex flex-col md:flex-row min-h-[640px]">
            
            {/* SIDEBAR (Desktop Left Navigation & Mobile Tab Bar) */}
            <div className="w-full md:w-64 bg-slate-900 text-slate-300 p-4 shrink-0 flex flex-col justify-between border-r border-slate-800">
              <div>
                {/* User / Workspace Header in Sidebar */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-900 font-bold text-sm flex items-center justify-center">
                      AC
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Alex's Demo Workspace</div>
                      <div className="text-[11px] text-slate-400">Engineering Team (Sample Data)</div>
                    </div>
                  </div>
                  <button className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Sidebar Menu Items (Horizontal on mobile, Vertical on desktop) */}
                <nav className="flex md:flex-col overflow-x-auto custom-scrollbar space-x-1 md:space-x-0 md:space-y-1 pb-2 md:pb-0">
                  {SIDEBAR_NAV.map((item) => {
                    const Icon = item.icon;
                    const isSelected = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleTabChange(item.id)}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-slate-800 text-white shadow-xs font-semibold'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`} />
                          <span>{item.label}</span>
                        </div>
                        {item.count && (
                          <span className={`ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                            isSelected ? 'bg-slate-700 text-emerald-300' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {item.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Footer Info (Desktop only) */}
              <div className="hidden md:block pt-4 border-t border-slate-800 text-[11px] text-slate-500">
                <div className="flex items-center justify-between mb-1">
                  <span>Workspace Tier</span>
                  <span className="text-slate-300 font-mono">Developer</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-2/3" />
                </div>
              </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 bg-slate-50 p-4 sm:p-6 lg:p-8 flex flex-col justify-between overflow-x-hidden">
              
              <div>
                {/* Main Content Top Navigation Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                      Good morning, Alex 👋
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Here is what is happening across your 4 active projects today.
                    </p>
                  </div>

                  {/* Actions & Search */}
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search tasks, commits..."
                        className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 outline-none focus:border-slate-400 w-40 sm:w-48"
                        readOnly
                      />
                    </div>
                    <button
                      onClick={() => handleTabChange('projects')}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-medium hover:bg-slate-800 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Project</span>
                    </button>
                  </div>
                </div>

                {/* 3 PRODUCT SUMMARY STAT CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  
                  {/* Card 1: Active Projects */}
                  <div 
                    onClick={() => handleTabChange('projects')}
                    className="p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-xs cursor-pointer transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500">Active Projects</span>
                      <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <FolderGit2 className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-extrabold text-slate-900">4</span>
                      <span className="text-xs text-emerald-600 font-medium font-mono">+1 this week</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">api-gateway, web-ui, auth, events</p>
                  </div>

                  {/* Card 2: Tasks This Week */}
                  <div 
                    onClick={() => handleTabChange('tasks')}
                    className="p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-xs cursor-pointer transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500">Tasks This Week</span>
                      <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                        <CheckSquare className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-extrabold text-slate-900">18</span>
                      <span className="text-xs text-slate-500 font-mono">{completedTaskCount} done ({completedTaskPct}%)</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{18 - completedTaskCount} remaining in sprint backlog</p>
                  </div>

                  {/* Card 3: Deployments */}
                  <div 
                    onClick={() => handleTabChange('deployments')}
                    className="p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-xs cursor-pointer transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500">Deployments</span>
                      <div className="p-1.5 rounded-lg bg-purple-50 text-purple-600 group-hover:bg-purple-100 transition-colors">
                        <Rocket className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-extrabold text-slate-900">6</span>
                      <span className="text-xs text-emerald-600 font-medium font-mono">100% success rate</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Latest 4m ago on prod-us-east</p>
                  </div>

                </div>

                {/* TAB CONDITIONAL MAIN PANELS */}
                
                {/* 1. OVERVIEW & PROJECTS VIEW */}
                {(activeTab === 'overview' || activeTab === 'projects') && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    
                    {/* Active Projects Status List (2 Cols) */}
                    <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                        <div className="flex items-center space-x-2">
                          <FolderGit2 className="w-4 h-4 text-slate-700" />
                          <h4 className="text-sm font-bold text-slate-900">Project Progress</h4>
                        </div>
                        <span className="text-xs text-slate-400 font-mono">Updated 12m ago</span>
                      </div>

                      <div className="space-y-4">
                        {DEMO_PROJECTS.map((proj) => (
                          <div key={proj.name} className="p-3.5 rounded-lg bg-slate-50/80 border border-slate-100 hover:bg-slate-100/80 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <span className={`w-2.5 h-2.5 rounded-full ${proj.color}`} />
                                <span className="text-xs font-bold text-slate-900 font-mono">{proj.name}</span>
                                <span className="text-[10px] text-slate-400 font-mono flex items-center">
                                  <GitBranch className="w-3 h-3 mr-0.5 text-slate-400" /> {proj.branch}
                                </span>
                              </div>
                              <span className="text-xs font-mono font-semibold text-slate-700">{proj.progress}%</span>
                            </div>
                            
                            {/* Progress bar */}
                            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-2">
                              <div
                                className={`h-full ${proj.color} transition-all duration-500`}
                                style={{ width: `${proj.progress}%` }}
                              />
                            </div>

                            <div className="flex items-center justify-between text-[11px] text-slate-400">
                              <span>Repository: <code className="text-slate-600 bg-slate-200/60 px-1 py-0.5 rounded">{proj.repo}</code></span>
                              <span>{proj.updated}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Tasks Checklist Side Box */}
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                          <div className="flex items-center space-x-2">
                            <CheckSquare className="w-4 h-4 text-emerald-600" />
                            <h4 className="text-sm font-bold text-slate-900">Sprint Tasks</h4>
                          </div>
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono">
                            Interactive Demo
                          </span>
                        </div>

                        <div className="space-y-3">
                          {tasks.map((task) => (
                            <div
                              key={task.id}
                              onClick={() => toggleTask(task.id)}
                              className={`p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                                task.done
                                  ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                                  : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 shadow-2xs'
                              }`}
                            >
                              <div className="flex items-start space-x-2.5">
                                <input
                                  type="checkbox"
                                  checked={task.done}
                                  onChange={() => toggleTask(task.id)}
                                  onClick={(e) => e.stopPropagation()}
                                  className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                                />
                                <div className="flex-1">
                                  <div className="font-medium leading-snug">{task.title}</div>
                                  <div className="flex items-center space-x-2 mt-1.5 text-[10px]">
                                    <span className="font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                                      {task.project}
                                    </span>
                                    <span className={`px-1.5 py-0.5 rounded font-medium ${
                                      task.priority === 'High' ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-600'
                                    }`}>
                                      {task.priority}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                        <button 
                          onClick={() => handleTabChange('tasks')}
                          className="text-xs font-semibold text-slate-700 hover:text-slate-900 inline-flex items-center"
                        >
                          <span>View all 18 sprint tasks</span>
                          <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </button>
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. DEPLOYMENTS VIEW */}
                {(activeTab === 'deployments' || activeTab === 'overview') && (
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs mb-6">
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                      <div className="flex items-center space-x-2">
                        <Rocket className="w-4 h-4 text-purple-600" />
                        <h4 className="text-sm font-bold text-slate-900">Recent Deployment Activity</h4>
                      </div>
                      <span className="text-xs text-slate-400 font-mono">Live CI/CD Pipeline Stream</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                            <th className="py-2 px-3">Environment</th>
                            <th className="py-2 px-3">Status</th>
                            <th className="py-2 px-3">Commit Hash</th>
                            <th className="py-2 px-3 hidden sm:table-cell">Message</th>
                            <th className="py-2 px-3 text-right">Time</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-xs">
                          {DEMO_DEPLOYMENTS.map((dep, idx) => (
                            <tr key={`${dep.env}-${dep.target}-${idx}`} className="hover:bg-slate-50/80 transition-colors">
                              <td className="py-3 px-3 font-semibold text-slate-800">
                                {dep.env} <span className="text-[10px] text-slate-400 font-normal">({dep.target})</span>
                              </td>
                              <td className="py-3 px-3">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${dep.badge}`}>
                                  <CheckCircle2 className="w-3 h-3 mr-1" />
                                  {dep.status}
                                </span>
                              </td>
                              <td className="py-3 px-3 font-mono text-slate-600">{dep.commit}</td>
                              <td className="py-3 px-3 text-slate-500 hidden sm:table-cell">{dep.msg}</td>
                              <td className="py-3 px-3 text-right text-slate-400 font-mono">{dep.time}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 3. ACTIVITY LOG VIEW */}
                {(activeTab === 'activity' || activeTab === 'overview') && (
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                      <div className="flex items-center space-x-2">
                        <Activity className="w-4 h-4 text-emerald-600" />
                        <h4 className="text-sm font-bold text-slate-900">Engineering Activity Stream</h4>
                      </div>
                      <span className="text-xs text-slate-400 font-mono font-normal">Real-time workspace events</span>
                    </div>

                    <div className="space-y-3">
                      {DEMO_ACTIVITIES.map((act, i) => (
                        <div key={`${act.user}-${act.time}-${i}`} className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                          <div className="flex items-center space-x-3">
                            <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center">
                              {act.user.charAt(0)}
                            </div>
                            <div>
                              <span className="font-semibold text-slate-900">{act.user}</span>{' '}
                              <span className="text-slate-600">{act.action}</span>{' '}
                              <code className="text-slate-800 bg-slate-200 px-1 py-0.5 rounded font-mono text-[10px]">{act.target}</code>
                            </div>
                          </div>
                          <span className="text-[11px] text-slate-400 font-mono">{act.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. SETTINGS VIEW */}
                {activeTab === 'settings' && (
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs max-w-xl">
                    <h4 className="text-base font-bold text-slate-900 mb-2">Workspace Preferences</h4>
                    <p className="text-xs text-slate-500 mb-4">Configure DevFlow integrations and workspace notifications.</p>
                    <div className="space-y-3 text-xs">
                      <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                        <span className="font-medium text-slate-800">GitHub Auto-Sync Commits</span>
                        <input type="checkbox" defaultChecked className="rounded text-emerald-600" />
                      </label>
                      <label className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                        <span className="font-medium text-slate-800">CI/CD Webhook Instant Alerts</span>
                        <input type="checkbox" defaultChecked className="rounded text-emerald-600" />
                      </label>
                    </div>
                  </div>
                )}

              </div>

              {/* MOCKUP BOTTOM DASHBOARD STATUS FOOTER */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2">
                <div className="flex items-center space-x-2 font-mono text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>DevFlow Workspace Demo Engine (Interactive Mode)</span>
                </div>
                <div className="flex items-center space-x-3 text-[11px]">
                  <span className="hover:text-slate-800 transition-colors">4 Projects</span>
                  <span>•</span>
                  <span className="hover:text-slate-800 transition-colors">18 Sprint Tasks</span>
                  <span>•</span>
                  <span className="hover:text-slate-800 transition-colors">6 Deployments</span>
                </div>
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
