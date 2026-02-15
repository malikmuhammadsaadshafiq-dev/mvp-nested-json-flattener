'use client'

import { useState } from 'react'
import { ChevronRight, ChevronDown, Check, Square, Type, Hash, ToggleLeft, Braces, List } from 'lucide-react'
import { cn, SchemaNode } from '../utils'

interface TreeNodeProps {
  node: SchemaNode
  selectedPaths: string[]
  onTogglePath: (path: string) => void
  level?: number
}

export function TreeNode({ node, selectedPaths, onTogglePath, level = 0 }: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(level < 2)
  const hasChildren = node.children && node.children.length > 0
  const isSelected = selectedPaths.includes(node.path)
  const isIndeterminate = hasChildren && node.children!.some(child => 
    selectedPaths.includes(child.path) || 
    (child.children && child.children.some(c => selectedPaths.includes(c.path)))
  ) && !isSelected

  const getIcon = () => {
    switch (node.type) {
      case 'string': return <Type className="w-3.5 h-3.5 text-emerald-500" />
      case 'number': return <Hash className="w-3.5 h-3.5 text-blue-500" />
      case 'boolean': return <ToggleLeft className="w-3.5 h-3.5 text-purple-500" />
      case 'array': return <List className="w-3.5 h-3.5 text-amber-500" />
      case 'object': return <Braces className="w-3.5 h-3.5 text-cyan-500" />
      default: return <div className="w-3.5 h-3.5 rounded-full bg-gray-400" />
    }
  }

  const handleCheckboxChange = () => {
    onTogglePath(node.path)
  }

  return (
    <div className="select-none">
      <div 
        className={cn(
          "flex items-center gap-2 py-1.5 px-2 rounded-md interactive cursor-pointer",
          "hover:bg-bg-hover",
          level === 0 && "font-medium"
        )}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
      >
        {hasChildren ? (
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsExpanded(!isExpanded)
            }}
            className="p-0.5 hover:bg-bg-active rounded interactive"
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4 text-text-secondary" />
            ) : (
              <ChevronRight className="w-4 h-4 text-text-secondary" />
            )}
          </button>
        ) : (
          <div className="w-5" />
        )}
        
        <div 
          className={cn(
            "w-4 h-4 border-2 rounded-sm flex items-center justify-center interactive cursor-pointer",
            isSelected 
              ? "bg-neo-accent border-neo-accent" 
              : isIndeterminate
                ? "border-neo-accent bg-neo-accent/20"
                : "border-border-default hover:border-border-strong"
          )}
          onClick={(e) => {
            e.stopPropagation()
            handleCheckboxChange()
          }}
        >
          {isSelected && <Check className="w-3 h-3 text-white" />}
          {isIndeterminate && <div className="w-2 h-0.5 bg-neo-accent" />}
        </div>
        
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {getIcon()}
          <span className={cn(
            "text-sm truncate",
            isSelected ? "text-text-primary font-medium" : "text-text-secondary"
          )}>
            {node.key}
          </span>
          <span className="text-xs text-text-tertiary font-mono">
            {node.type}
          </span>
        </div>
      </div>
      
      {isExpanded && hasChildren && (
        <div className="border-l border-border-default/30 ml-4">
          {node.children!.map((child, idx) => (
            <TreeNode
              key={`${child.path}-${idx}`}
              node={child}
              selectedPaths={selectedPaths}
              onTogglePath={onTogglePath}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}