import React from 'react'
import { Lightbulb, Database, Package, Wrench } from 'lucide-react'
import type { ProjectAnalysis } from '../../types/analysis'
import { Card, Typography, Badge } from '@components/common'
import { DonutChart } from '@components/charts/DonutChart'
import { cn } from '@utils/cn'

interface TechStackTabProps {
  analysis: ProjectAnalysis
}

/**
 * TechStackTab Component
 * Technology stack analysis and recommendations
 */
export const TechStackTab: React.FC<TechStackTabProps> = ({ analysis }) => {
  // Prepare language chart data
  const languageData = Object.entries(analysis.techStack.languages).map(
    ([name, value]) => ({
      name,
      value,
    })
  )

  // Group libraries by category
  const categorizedLibs = analysis.techStack.libraries.reduce(
    (acc, lib) => {
      const category = lib.category || 'Other'
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(lib)
      return acc
    },
    {} as Record<string, typeof analysis.techStack.libraries>
  )

  // Category icons
  const categoryIcons: Record<string, any> = {
    Frontend: Package,
    Backend: Database,
    'State Management': Wrench,
    Testing: Wrench,
    'Build Tool': Wrench,
    Database: Database,
    Other: Package,
  }

  return (
    <div className="space-y-6">
      {/* Language Distribution Chart */}
      <Card>
        <Typography variant="h6" className="mb-4 text-center">
          Language Distribution
        </Typography>
        <div className="flex justify-center">
          <DonutChart data={languageData} size="md" centerText="Languages" />
        </div>
      </Card>

      {/* Tech Diversity Score */}
      {analysis.techDiversityScore && (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <Typography variant="h6">Technology Diversity Score</Typography>
            <Typography variant="h4" className="text-primary-600">
              {analysis.techDiversityScore}
            </Typography>
          </div>

          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full transition-all"
              style={{ width: `${analysis.techDiversityScore}%` }}
            />
          </div>

          <Typography variant="bodySmall" color="muted">
            {analysis.techDiversityScore >= 75
              ? 'Excellent technology diversity! Your stack covers multiple domains effectively.'
              : analysis.techDiversityScore >= 50
                ? 'Good diversity. Consider exploring additional complementary technologies.'
                : 'Limited diversity. Expanding your tech stack could improve versatility.'}
          </Typography>
        </Card>
      )}

      {/* Frameworks & Libraries */}
      <Card>
        <Typography variant="h6" className="mb-4">
          Frameworks & Libraries
        </Typography>

        <div className="space-y-6">
          {Object.entries(categorizedLibs).map(([category, libs]) => {
            const Icon = categoryIcons[category] || Package

            return (
              <div key={category}>
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-5 h-5 text-primary-600" />
                  <Typography variant="body" className="font-medium">
                    {category}
                  </Typography>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {libs.map((lib, index) => (
                    <div
                      key={index}
                      className={cn(
                        'p-3 rounded-lg',
                        'bg-gray-50 dark:bg-gray-800',
                        'border border-gray-200 dark:border-gray-700'
                      )}
                    >
                      <Typography variant="body" className="font-medium mb-1">
                        {lib.name}
                      </Typography>
                      <Typography variant="bodySmall" color="muted">
                        v{lib.version}
                      </Typography>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Databases */}
      {analysis.techStack.databases.length > 0 && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-primary-600" />
            <Typography variant="h6">Databases</Typography>
          </div>

          <div className="flex flex-wrap gap-2">
            {analysis.techStack.databases.map((db, index) => (
              <Badge key={index} variant="primary" size="lg">
                {db}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Technology Tag Cloud */}
      <Card>
        <Typography variant="h6" className="mb-4">
          All Technologies
        </Typography>

        <div className="flex flex-wrap gap-2">
          {/* Frameworks */}
          {analysis.techStack.frameworks.map((tech, index) => (
            <Badge key={`fw-${index}`} variant="primary" size="lg">
              {tech}
            </Badge>
          ))}

          {/* Languages */}
          {Object.keys(analysis.techStack.languages).map((lang, index) => (
            <Badge key={`lang-${index}`} variant="secondary" size="lg">
              {lang}
            </Badge>
          ))}

          {/* Databases */}
          {analysis.techStack.databases.map((db, index) => (
            <Badge key={`db-${index}`} variant="success" size="lg">
              {db}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Recommended Technologies */}
      {analysis.recommendedTechs && analysis.recommendedTechs.length > 0 && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            <Typography variant="h6">Recommended Technologies to Learn</Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analysis.recommendedTechs.map((tech, index) => (
              <div
                key={index}
                className={cn(
                  'p-4 rounded-lg border-2',
                  'bg-gradient-to-br from-primary-50 to-secondary-50',
                  'dark:from-primary-900/10 dark:to-secondary-900/10',
                  'border-primary-200 dark:border-primary-800'
                )}
              >
                <Badge variant="primary" size="sm" className="mb-2">
                  {tech.category}
                </Badge>
                <Typography variant="body" className="font-bold mb-2">
                  {tech.name}
                </Typography>
                <Typography variant="bodySmall" color="muted">
                  {tech.reason}
                </Typography>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

export default TechStackTab
