
import React, { useState } from 'react';
import { Icons } from './IconSet';
import { Button } from './Components';
import { BusinessUnit, StaffMember } from '../types';

// --- Sub Components ---

const KPICard = ({ title, value, icon: Icon, colorClass, trend }: { title: string, value: string, icon: any, colorClass: string, trend?: string }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-full relative overflow-hidden group hover:shadow-md transition-shadow">
    <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 ${colorClass.replace('text-', 'bg-')}`} />
    <div className="flex justify-between items-start mb-4 relative z-10">
       <div className={`p-3 rounded-2xl ${colorClass.replace('text-', 'bg-').replace('600', '50').replace('700', '50')} ${colorClass}`}>
          <Icon className="w-6 h-6" />
       </div>
       {trend && (
         <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
           <Icons.Trending className="w-3 h-3" /> {trend}
         </span>
       )}
    </div>
    <div>
      <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-800 tracking-tight">{value}</h3>
    </div>
  </div>
);

const InsightCard = ({ type, text }: { type: 'alert' | 'info' | 'success', text: string }) => {
  const styles = {
    alert: "bg-red-50 border-red-100 text-red-700",
    info: "bg-blue-50 border-blue-100 text-blue-700",
    success: "bg-green-50 border-green-100 text-green-700"
  };
  const icons = {
    alert: Icons.Warning,
    info: Icons.Help,
    success: Icons.CheckCircle
  };
  const Icon = icons[type];

  return (
    <div className={`p-4 rounded-xl border flex items-start gap-3 ${styles[type]}`}>
       <Icon className="w-5 h-5 shrink-0 mt-0.5" />
       <p className="font-bold text-sm leading-relaxed">{text}</p>
    </div>
  );
};

// --- TABS ---

const HomeTab = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    {/* Global KPIs */}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <KPICard title="Total Revenue" value="₹82,500" icon={Icons.Wallet} colorClass="text-emerald-600" trend="+12%" />
      <KPICard title="Net Profit" value="₹38,200" icon={Icons.Trending} colorClass="text-blue-600" />
      <KPICard title="Managers" value="4" icon={Icons.Manager} colorClass="text-purple-600" />
      <KPICard title="Total Staff" value="42" icon={Icons.Team} colorClass="text-orange-600" />
      <KPICard title="Pending" value="₹3,200" icon={Icons.Clock} colorClass="text-red-600" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Revenue Split */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
           <Icons.Pie className="text-slate-400" /> Revenue Split
        </h3>
        <div className="flex flex-col gap-4">
           {[
             { label: 'Dhaba', val: '24,000', pct: 56, color: 'bg-orange-500' },
             { label: 'Bar', val: '12,500', pct: 29, color: 'bg-blue-600' },
             { label: 'Lodge', val: '4,800', pct: 11, color: 'bg-purple-600' },
             { label: 'Snooker', val: '1,200', pct: 4, color: 'bg-emerald-500' },
           ].map((item, i) => (
             <div key={i}>
                <div className="flex justify-between text-sm font-bold mb-1">
                   <span className="text-slate-600">{item.label}</span>
                   <span className="text-slate-900">₹{item.val}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                   <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Quick Insights */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
         <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
           <Icons.Help className="text-slate-400" /> Quick Insights
        </h3>
        <div className="space-y-3">
           <InsightCard type="alert" text="Bar Manager reported a ₹500 variance in cash shift 2." />
           <InsightCard type="info" text="Dhaba requires 2 extra waiters for weekend shift." />
           <InsightCard type="success" text="Lodge Occupancy reached 80% this week." />
        </div>
      </div>
    </div>
  </div>
);

// --- MANAGER MANAGEMENT TAB ---

const INITIAL_MANAGERS = [
  { id: 'M1', name: 'Vikram Singh', bu: BusinessUnit.BAR, phone: '9876543212', salary: 35000, status: 'Active', experience: '5 Years' },
  { id: 'M2', name: 'Rahul Kumar', bu: BusinessUnit.DHABA, phone: '9876543210', salary: 32000, status: 'Active', experience: '3 Years' },
  { id: 'M3', name: 'Priya Sharma', bu: BusinessUnit.ROOMS, phone: '9876543214', salary: 30000, status: 'Active', experience: '4 Years' },
  { id: 'M4', name: 'Amit Verma', bu: BusinessUnit.SNOOKER, phone: '9876543215', salary: 20000, status: 'On Leave', experience: '2 Years' },
];

const ManagersTab = () => {
  const [managers, setManagers] = useState(INITIAL_MANAGERS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newManager, setNewManager] = useState({ name: '', bu: BusinessUnit.DHABA, phone: '', salary: '' });

  const handleAddManager = () => {
      if (!newManager.name || !newManager.salary) return;
      const newM = {
          id: Math.random().toString(36).substr(2, 9),
          name: newManager.name,
          bu: newManager.bu,
          phone: newManager.phone || '-',
          salary: parseInt(newManager.salary),
          status: 'Active',
          experience: '0 Years'
      };
      setManagers(prev => [newM, ...prev]);
      setShowAddModal(false);
      setNewManager({ name: '', bu: BusinessUnit.DHABA, phone: '', salary: '' });
  };

  const handleRemove = (id: string) => {
      if(window.confirm("Are you sure you want to remove this Manager? They will lose access immediately.")) {
          setManagers(prev => prev.filter(m => m.id !== id));
      }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black text-slate-800">Managers Directory</h2>
            <p className="text-slate-500">Manage access for Unit Leads</p>
          </div>
          <Button icon={<Icons.AddUser className="w-4 h-4"/>} onClick={() => setShowAddModal(true)}>Hire Manager</Button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {managers.map(m => (
             <div key={m.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6 group hover:shadow-md transition-all">
                <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 font-black text-2xl group-hover:bg-slate-800 group-hover:text-white transition-colors">
                    {m.name.charAt(0)}
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg text-slate-900">{m.name}</h3>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{m.bu} Manager</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${m.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                            {m.status}
                        </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm">
                        <span className="font-mono text-slate-500">{m.phone}</span>
                        <span className="font-bold text-slate-800">₹{m.salary.toLocaleString()}</span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-50 flex gap-2">
                        <button className="flex-1 py-2 rounded-lg bg-slate-50 text-slate-600 font-bold text-xs hover:bg-slate-100">Edit Details</button>
                        <button onClick={() => handleRemove(m.id)} className="flex-1 py-2 rounded-lg bg-red-50 text-red-600 font-bold text-xs hover:bg-red-100">Remove</button>
                    </div>
                </div>
             </div>
          ))}
       </div>

       {/* Add Manager Modal */}
       {showAddModal && (
          <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
             <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
                <h3 className="text-2xl font-black text-slate-900 mb-6">Assign New Manager</h3>
                
                <div className="space-y-4 mb-8">
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                        <input 
                            value={newManager.name} 
                            onChange={e => setNewManager({...newManager, name: e.target.value})} 
                            className="w-full p-4 border border-slate-200 rounded-xl mt-1 outline-none focus:border-slate-800 font-bold" 
                            placeholder="e.g. Vikram Singh"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase">Business Unit</label>
                        <div className="grid grid-cols-2 gap-2 mt-1">
                            {[BusinessUnit.DHABA, BusinessUnit.BAR, BusinessUnit.ROOMS, BusinessUnit.SNOOKER].map(bu => (
                                <button
                                    key={bu}
                                    onClick={() => setNewManager({...newManager, bu})}
                                    className={`p-3 rounded-xl text-xs font-bold border-2 transition-all ${newManager.bu === bu ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-100 text-slate-500 hover:border-slate-300'}`}
                                >
                                    {bu}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                            <input 
                                value={newManager.phone} 
                                onChange={e => setNewManager({...newManager, phone: e.target.value})} 
                                className="w-full p-4 border border-slate-200 rounded-xl mt-1 outline-none focus:border-slate-800" 
                                placeholder="98..."
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase">Salary</label>
                            <input 
                                type="number"
                                value={newManager.salary} 
                                onChange={e => setNewManager({...newManager, salary: e.target.value})} 
                                className="w-full p-4 border border-slate-200 rounded-xl mt-1 outline-none focus:border-slate-800" 
                                placeholder="₹"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex gap-3">
                   <Button variant="secondary" fullWidth onClick={() => setShowAddModal(false)}>Cancel</Button>
                   <Button fullWidth onClick={handleAddManager} className="bg-slate-900 text-white shadow-xl">Assign & Create ID</Button>
                </div>
             </div>
          </div>
       )}
    </div>
  );
};

export const SuperAdminDashboard = ({ onExit }: { onExit: () => void }) => {
  const [activeTab, setActiveTab] = useState<'HOME' | 'MANAGERS'>('HOME');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
       {/* Top Navigation */}
       <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-xl">
          <div className="max-w-7xl mx-auto px-4">
             <div className="flex justify-between items-center h-20 border-b border-slate-800">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
                      <span className="font-serif font-bold text-2xl">T</span>
                   </div>
                   <div>
                      <h1 className="font-bold text-xl leading-none">Super Admin</h1>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Thakur’s Grandpoint • Owner View</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300">
                        <Icons.Shield className="w-3 h-3 text-emerald-500" />
                        SECURE ADMIN MODE
                    </div>
                    <button 
                    onClick={onExit}
                    className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
                    >
                    <Icons.Logout className="w-4 h-4" /> Exit
                    </button>
                </div>
             </div>
             
             {/* Tabs */}
             <div className="flex gap-6 py-4">
                <button
                    onClick={() => setActiveTab('HOME')}
                    className={`flex items-center gap-2 pb-1 border-b-2 transition-all ${activeTab === 'HOME' ? 'border-orange-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                >
                    <Icons.Grid className="w-5 h-5" />
                    <span className="font-bold text-sm">Overview</span>
                </button>
                <button
                    onClick={() => setActiveTab('MANAGERS')}
                    className={`flex items-center gap-2 pb-1 border-b-2 transition-all ${activeTab === 'MANAGERS' ? 'border-orange-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                >
                    <Icons.Briefcase className="w-5 h-5" />
                    <span className="font-bold text-sm">Managers</span>
                </button>
             </div>
          </div>
       </header>

       {/* Main Content Area */}
       <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
          {activeTab === 'HOME' && <HomeTab />}
          {activeTab === 'MANAGERS' && <ManagersTab />}
       </main>
    </div>
  );
};
