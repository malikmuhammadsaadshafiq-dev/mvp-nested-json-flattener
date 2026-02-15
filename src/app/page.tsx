'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  FileJson, 
  Trash2, 
  Search, 
  Download, 
  Moon, 
  Sun, 
  Activity,
  Database,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  Filter,
  MoreHorizontal,
  FileSpreadsheet
} from 'lucide-react'
import { cn, ConversionItem, SchemaNode, analyzeJSON, flattenJSON, generateCSV, downloadFile, formatDate, formatFileSize } from './utils'
import { TreeNode } from './components/TreeNode'
import { FileUpload } from './components/FileUpload'
import { Toast } from './components/Toast'
import { Sidebar } from './components/Sidebar'
import { CSVPreview } from './components/CSVPreview'

type Tab = 'home' | 'dashboard' | 'settings'
type ToastType = { message: string; type: 'success' | 'error' } | null

const initialItems: ConversionItem[] = [
  { id: '1', name: 'E-commerce Product Feed', date: '2024-03-15T10:30:00', sourceType: 'json', rowCount: 1247, columnCount: 12, status: 'completed', fileSize: '2.4 MB' },
  { id: '2', name: 'User Analytics Export', date: '2024-03-14T16:45:00', sourceType: 'api', rowCount: 5683, columnCount: 8, status: 'completed', fileSize: '8.1 MB' },
  { id: '3', name: 'Nested API Response', date: '2024-03-14T09:20:00', sourceType: 'json', rowCount: 156, columnCount: 24, status: 'completed', fileSize: '456 KB' },
  { id: '4', name: 'Customer Database Backup', date: '2024-03-13T14:15:00', sourceType: 'json', rowCount: 8921, columnCount: 15, status: 'completed', fileSize: '12.3 MB' },
  { id: '5', name: 'Transaction Log Analysis', date: '2024-03-12T11:00:00', sourceType: 'api', rowCount: 45000, columnCount: 6, status: 'completed', fileSize: '45.2 MB' },
  { id: '6', name: 'Product Inventory Sync', date: '2024-03-11T16:30:00', sourceType: 'json', rowCount: 334, columnCount: 18, status: 'error', fileSize: '1.2 MB' },
  { id: '7', name: 'Marketing Campaign Data', date: '2024-03-10T09:45:00', sourceType: 'json', rowCount: 2156, columnCount: 9, status: 'completed', fileSize: '3.8 MB' },
  { id: '8', name: 'User Session Events', date: '2024-03-09T13:20:00', sourceType: 'api', rowCount: 12780, columnCount: 11, status: 'completed', fileSize: '18.5 MB' },
  { id: '9', name: 'Order History Export', date: '2024-03-08T10:00:00', sourceType: 'json', rowCount: 5432, columnCount: 14, status: 'completed', fileSize: '7.9 MB' },
  { id: '10', name: 'Real-time Metrics Feed', date: '2024-03-07T15:30:00', sourceType: 'api', rowCount: 89, columnCount: 32, status: 'processing', fileSize: '234 KB' },
  { id: '11', name: 'Legacy Data Migration', date: '2024-03-06T11:15:00', sourceType: 'json', rowCount: 67890, columnCount: 7, status: 'completed', fileSize: '89.4 MB' },
  { id: '12', name: 'Webhook Payload Archive', date: '2024-03-05T14:45:00', sourceType: 'json', rowCount: 445, columnCount: 21, status: 'completed', fileSize: '2.1 MB' }
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [items, setItems] = useState<ConversionItem[]>(initialItems)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date')
  const [toast, setToast] = useState<ToastType>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Chen')
  
  // JSON Flattener state
  const [jsonData, setJsonData] = useState<any>(null)
  const [schema, setSchema] = useState<SchemaNode[]>([])
  const [selectedPaths, setSelectedPaths] = useState<string[]>([])
  const [flattenedData, setFlattenedData] = useState<Record<string, any>[]>([])
  const [fileName, setFileName] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('json-flattener-items')
    const savedDarkMode = localStorage.getItem('json-flattener-dark-mode')
    const savedUserName = localStorage.getItem('json-flattener-user-name')
    
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {}
    }
    if (savedDarkMode) {
      setDarkMode(savedDarkMode === 'true')
    }
    if (savedUserName) {
      setUserName(savedUserName)
    }
    
    // Simulate initial load
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('json-flattener-items', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    localStorage.setItem('json-flattener-dark-mode', String(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('json-flattener-user-name', userName)
  }, [userName])

  const handleFileSelect = useCallback((file: File) => {
    setIsProcessing(true)
    setFileName(file.name.replace('.json', ''))
    
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string
        const data = JSON.parse(text)
        setJsonData(data)
        const analyzed = analyzeJSON(data)
        setSchema(analyzed)
        setSelectedPaths([])
        setFlattenedData([])
        setToast({ message: 'JSON loaded successfully', type: 'success' })
        
        // Add to history
        const newItem: ConversionItem = {
          id: Date.now().toString(),
          name: file.name.replace('.json', ''),
          date: new Date().toISOString(),
          sourceType: 'json',
          rowCount: Array.isArray(data) ? data.length : 1,
          columnCount: 0,
          status: 'processing',
          fileSize: formatFileSize(file.size)
        }
        setItems(prev => [newItem, ...prev])
      } catch (err) {
        setToast({ message: 'Invalid JSON file', type: 'error' })
      } finally {
        setIsProcessing(false)
      }
    }
    reader.readAsText(file)
  }, [])

  const togglePath = useCallback((path: string) => {
    setSelectedPaths(prev => {
      const exists = prev.includes(path)
      if (exists) {
        return prev.filter(p => p !== path)
      }
      return [...prev, path]
    })
  }, [])

  const handleFlatten = useCallback(() => {
    if (!jsonData || selectedPaths.length === 0) return
    
    setIsProcessing(true)
    // Simulate processing time for UX
    setTimeout(() => {
      const flat = flattenJSON(jsonData, selectedPaths)
      setFlattenedData(flat)
      
      // Update the processing item to completed
      setItems(prev => prev.map(item => 
        item.status === 'processing' && item.name === fileName
          ? { ...item, status: 'completed', columnCount: selectedPaths.length, rowCount: flat.length }
          : item
      ))
      
      setIsProcessing(false)
      setToast({ message: `Flattened ${flat.length} rows`, type: 'success' })
    }, 400)
  }, [jsonData, selectedPaths, fileName])

  const handleDownloadCSV = useCallback(() => {
    if (flattenedData.length === 0) return
    const csv = generateCSV(flattenedData)
    downloadFile(csv, `${fileName || 'export'}.csv`, 'text/csv')
    setToast({ message: 'CSV downloaded', type: 'success' })
  }, [flattenedData, fileName])

  const handleDeleteItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    setToast({ message: 'Item deleted', type: 'success' })
  }, [])

  const handleExportData = useCallback(() => {
    const data = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }, [items])

  const filteredItems = items
    .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return 0
    })

  const stats = {
    total: items.length,
    completed: items.filter(i => i.status === 'completed').length,
    totalRows: items.reduce((acc, i) => acc + i.rowCount, 0),
    recent: items.slice(0, 5)
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg-base">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-neo-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-text-secondary">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-bg-base overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-12 border-b-4 border-black flex items-center justify-between px-4 bg-bg-raised flex-shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="font-bold text-sm tracking-tight">
              {activeTab === 'home' && 'JSON Converter'}
              {activeTab === 'dashboard' && 'Dashboard'}
              {activeTab === 'settings' && 'Settings'}
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <div className="w-2 h-2 rounded-full bg-color-success" />
              System Ready
            </div>
            <div className="w-px h-4 bg-border-default" />
            <span className="text-xs text-text-secondary">{userName}</span>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            
            {/* HOME TAB */}
            {activeTab === 'home' && (
              <div className="space-y-6">
                {/* Upload Section */}
                <div className="border-4 border-black bg-white shadow-neo p-6 rounded-lg">
                  <div className="mb-4">
                    <h2 className="text-lg font-bold mb-1">Upload JSON</h2>
                    <p className="text-sm text-text-secondary">Drop a JSON file to analyze and flatten its structure</p>
                  </div>
                  <FileUpload onFileSelect={handleFileSelect} />
                </div>

                {isProcessing && (
                  <div className="flex items-center justify-center py-8 border-4 border-black bg-bg-raised rounded-lg">
                    <Loader2 className="w-5 h-5 animate-spin text-neo-accent mr-2" />
                    <span className="text-sm text-text-secondary">Processing...</span>
                  </div>
                )}

                {/* Tree View and Preview */}
                {schema.length > 0 && !isProcessing && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Tree View */}
                    <div className="border-4 border-black bg-white shadow-neo rounded-lg overflow-hidden">
                      <div className="px-4 py-3 border-b-4 border-black bg-bg-base flex items-center justify-between">
                        <div>
                          <h3 className="text-sm font-bold uppercase tracking-wide">Field Selection</h3>
                          <p className="text-xs text-text-secondary mt-0.5">
                            {selectedPaths.length} fields selected
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedPaths([])}
                          className="text-xs text-text-secondary hover:text-text-primary interactive"
                        >
                          Clear all
                        </button>
                      </div>
                      <div className="p-2 max-h-96 overflow-auto">
                        {schema.map((node, idx) => (
                          <TreeNode
                            key={idx}
                            node={node}
                            selectedPaths={selectedPaths}
                            onTogglePath={togglePath}
                          />
                        ))}
                      </div>
                      <div className="p-3 border-t-4 border-black bg-bg-base">
                        <button
                          onClick={handleFlatten}
                          disabled={selectedPaths.length === 0}
                          className={cn(
                            "w-full py-2 px-4 text-sm font-bold uppercase border-4 border-black shadow-neo-sm interactive rounded",
                            selectedPaths.length > 0
                              ? "bg-neo-accent text-white hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          )}
                        >
                          Flatten Selected Fields
                        </button>
                      </div>
                    </div>

                    {/* Preview */}
                    <div>
                      {flattenedData.length > 0 ? (
                        <CSVPreview 
                          data={flattenedData} 
                          onDownload={handleDownloadCSV}
                        />
                      ) : (
                        <div className="border-4 border-black bg-bg-raised rounded-lg p-8 text-center h-full flex flex-col items-center justify-center">
                          <FileSpreadsheet className="w-12 h-12 text-text-tertiary mb-3" />
                          <p className="text-sm text-text-secondary">Select fields and click Flatten to see preview</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Recent Conversions */}
                <div className="border-4 border-black bg-white shadow-neo rounded-lg overflow-hidden">
                  <div className="px-4 py-3 border-b-4 border-black bg-bg-base flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-wide">Recent Conversions</h3>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-text-tertiary" />
                        <input
                          type="text"
                          placeholder="Search..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9 pr-3 py-1.5 text-sm border-2 border-black rounded-md w-48 focus:border-neo-accent focus:outline-none interactive bg-bg-base"
                        />
                      </div>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="px-3 py-1.5 text-sm border-2 border-black rounded-md bg-bg-base focus:border-neo-accent focus:outline-none interactive"
                      >
                        <option value="date">Sort by Date</option>
                        <option value="name">Sort by Name</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-border-default">
                    {filteredItems.length === 0 ? (
                      <div className="p-8 text-center">
                        <FileJson className="w-12 h-12 text-text-tertiary mx-auto mb-3" />
                        <p className="text-sm text-text-secondary">No conversions found</p>
                        <button 
                          onClick={() => setSearchQuery('')}
                          className="mt-2 text-sm text-neo-accent hover:underline"
                        >
                          Clear search
                        </button>
                      </div>
                    ) : (
                      filteredItems.map((item) => (
                        <div 
                          key={item.id}
                          className="flex items-center justify-between px-4 py-3 hover:bg-bg-hover interactive"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className={cn(
                              "w-8 h-8 border-2 border-black flex items-center justify-center flex-shrink-0",
                              item.status === 'completed' ? "bg-color-success/10" : 
                              item.status === 'error' ? "bg-color-error/10" : "bg-amber-100"
                            )}>
                              {item.status === 'completed' ? (
                                <CheckCircle2 className="w-4 h-4 text-color-success" />
                              ) : item.status === 'error' ? (
                                <AlertCircle className="w-4 h-4 text-color-error" />
                              ) : (
                                <Loader2 className="w-4 h-4 text-amber-600 animate-spin" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium text-text-primary truncate">{item.name}</p>
                              <div className="flex items-center gap-3 text-xs text-text-secondary">
                                <span>{formatDate(item.date)}</span>
                                <span>•</span>
                                <span>{item.rowCount.toLocaleString()} rows</span>
                                <span>•</span>
                                <span>{item.columnCount} cols</span>
                                <span>•</span>
                                <span>{item.fileSize}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDeleteItem(item.id)}
                              className="p-2 text-text-secondary hover:text-color-error hover:bg-color-error/10 rounded interactive"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* DASHBOARD TAB */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="border-4 border-black bg-white shadow-neo p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">Total Files</span>
                      <Database className="w-4 h-4 text-text-tertiary" />
                    </div>
                    <p className="text-2xl font-bold font-tabular">{stats.total}</p>
                    <p className="text-xs text-color-success mt-1">+{Math.floor(Math.random() * 10)}% this week</p>
                  </div>
                  
                  <div className="border-4 border-black bg-white shadow-neo p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">Success Rate</span>
                      <CheckCircle2 className="w-4 h-4 text-text-tertiary" />
                    </div>
                    <p className="text-2xl font-bold font-tabular">
                      {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                    </p>
                    <p className="text-xs text-text-secondary mt-1">{stats.completed} successful</p>
                  </div>
                  
                  <div className="border-4 border-black bg-white shadow-neo p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">Rows Processed</span>
                      <Activity className="w-4 h-4 text-text-tertiary" />
                    </div>
                    <p className="text-2xl font-bold font-tabular">{(stats.totalRows / 1000).toFixed(1)}k</p>
                    <p className="text-xs text-text-secondary mt-1">All time</p>
                  </div>
                  
                  <div className="border-4 border-black bg-white shadow-neo p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">Avg. Size</span>
                      <Clock className="w-4 h-4 text-text-tertiary" />
                    </div>
                    <p className="text-2xl font-bold font-tabular">12.4 MB</p>
                    <p className="text-xs text-text-secondary mt-1">Per file</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="border-4 border-black bg-white shadow-neo rounded-lg overflow-hidden">
                    <div className="px-4 py-3 border-b-4 border-black bg-bg-base">
                      <h3 className="text-sm font-bold uppercase tracking-wide">Recent Activity</h3>
                    </div>
                    <div className="divide-y divide-border-default">
                      {stats.recent.map((item) => (
                        <div key={item.id} className="px-4 py-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-neo-accent" />
                            <div>
                              <p className="text-sm font-medium">{item.name}</p>
                              <p className="text-xs text-text-secondary">{formatDate(item.date)}</p>
                            </div>
                          </div>
                          <span className={cn(
                            "text-xs px-2 py-1 rounded font-medium border-2",
                            item.status === 'completed' ? "bg-color-success/10 text-color-success border-color-success" :
                            item.status === 'error' ? "bg-color-error/10 text-color-error border-color-error" :
                            "bg-amber-100 text-amber-700 border-amber-400"
                          )}>
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-4 border-black bg-white shadow-neo rounded-lg overflow-hidden">
                    <div className="px-4 py-3 border-b-4 border-black bg-bg-base">
                      <h3 className="text-sm font-bold uppercase tracking-wide">Status Breakdown</h3>
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-text-secondary">Completed</span>
                          <span className="font-medium">{stats.completed}</span>
                        </div>
                        <div className="h-2 bg-bg-base border-2 border-black rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-color-success"
                            style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-text-secondary">Processing</span>
                          <span className="font-medium">{items.filter(i => i.status === 'processing').length}</span>
                        </div>
                        <div className="h-2 bg-bg-base border-2 border-black rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-amber-500"
                            style={{ width: `${stats.total > 0 ? (items.filter(i => i.status === 'processing').length / stats.total) * 100 : 0}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-text-secondary">Failed</span>
                          <span className="font-medium">{items.filter(i => i.status === 'error').length}</span>
                        </div>
                        <div className="h-2 bg-bg-base border-2 border-black rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-color-error"
                            style={{ width: `${stats.total > 0 ? (items.filter(i => i.status === 'error').length / stats.total) * 100 : 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="max-w-2xl space-y-6">
                <div className="border-4 border-black bg-white shadow-neo rounded-lg p-6">
                  <h2 className="text-lg font-bold mb-4">Appearance</h2>
                  <div className="flex items-center justify-between py-3 border-b border-border-default">
                    <div>
                      <p className="font-medium text-sm">Dark Mode</p>
                      <p className="text-xs text-text-secondary">Toggle between light and dark themes</p>
                    </div>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={cn(
                        "w-12 h-6 border-2 border-black rounded-full relative transition-colors",
                        darkMode ? "bg-neo-accent" : "bg-bg-base"
                      )}
                    >
                      <div className={cn(
                        "absolute top-0.5 left-0.5 w-4 h-4 bg-white border-2 border-black rounded-full transition-transform",
                        darkMode ? "translate-x-6" : "translate-x-0"
                      )}>
                        {darkMode ? <Moon className="w-3 h-3 text-black" /> : <Sun className="w-3 h-3 text-black" />}
                      </div>
                    </button>
                  </div>
                </div>

                <div className="border-4 border-black bg-white shadow-neo rounded-lg p-6">
                  <h2 className="text-lg font-bold mb-4">Profile</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Display Name</label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full px-3 py-2 text-sm border-2 border-black rounded-md focus:border-neo-accent focus:outline-none interactive bg-bg-base"
                        placeholder="e.g., John Doe"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-4 border-black bg-white shadow-neo rounded-lg p-6">
                  <h2 className="text-lg font-bold mb-4">Data Management</h2>
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium text-sm">Export History</p>
                      <p className="text-xs text-text-secondary">Download all conversion history as JSON</p>
                    </div>
                    <button
                      onClick={handleExportData}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase bg-neo-accent text-white border-2 border-black shadow-neo-sm hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 interactive rounded"
                    >
                      <Download className="w-4 h-4" />
                      Export
                    </button>
                  </div>
                </div>

                <div className="border-4 border-black bg-white shadow-neo rounded-lg p-6">
                  <h2 className="text-lg font-bold mb-4 text-color-error">Danger Zone</h2>
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium text-sm">Clear All History</p>
                      <p className="text-xs text-text-secondary">Permanently delete all conversion records</p>
                    </div>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure? This cannot be undone.')) {
                          setItems([])
                          setToast({ message: 'History cleared', type: 'success' })
                        }
                      }}
                      className="px-4 py-2 text-sm font-bold uppercase text-color-error border-2 border-color-error hover:bg-color-error/10 interactive rounded"
                    >
                      Clear Data
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}