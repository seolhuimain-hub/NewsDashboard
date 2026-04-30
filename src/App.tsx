/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex bg-[#050505] min-h-screen text-white selection:bg-purple-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <Dashboard activeTab={activeTab} />
    </div>
  );
}
