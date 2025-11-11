import React, { useState } from 'react'
import { MdSearch, MdFolder } from 'react-icons/md'

import { ProjectCard } from '../components/ProjectCard'
import { getAllProjects, getBookmarkedProjects } from '../data/projectData'
import type { Project } from '../types'

/**
 * Projects page component
 * Shows bookmarked projects on the left and all projects in a grid on the right
 * Layout wrapper (flex container) is provided by ChatLayout
 */
export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(getAllProjects())
  const [searchQuery, setSearchQuery] = useState('')
  const bookmarkedProjects = projects.filter((p) => p.isBookmarked)

  const filteredProjects = projects.filter((project) => {
    if (!searchQuery.trim()) return true
    const query = searchQuery.toLowerCase()
    return (
      project.title.toLowerCase().includes(query) ||
      project.summary.toLowerCase().includes(query) ||
      project.tags.some((tag) => tag.toLowerCase().includes(query))
    )
  })

  const handleToggleBookmark = (projectId: string) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, isBookmarked: !project.isBookmarked }
          : project,
      ),
    )
  }

  return (
    <>
      {/* Left Sidebar - Bookmarked Projects */}
      <aside className="w-80 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Bookmarked
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {bookmarkedProjects.length} projects
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {bookmarkedProjects.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
              No bookmarked projects yet
            </div>
          ) : (
            <div className="space-y-2">
              {bookmarkedProjects.map((project) => (
                <button
                  key={project.id}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                    {project.title.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {project.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {project.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <MdFolder className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Projects
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Explore SSArchive project collection
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-96">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </header>

        {/* Projects Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No projects found
              </p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                Try adjusting your search query
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
