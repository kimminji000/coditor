import React from 'react'
import {
  Card,
  Container,
  Divider,
  Badge,
  Avatar,
  Typography,
  Button,
} from '@components/common'
import { Heart, MessageCircle, Share2 } from 'lucide-react'

/**
 * Layout Components Demo Page
 * Showcases Card, Container, Divider, Badge, and Avatar components
 */
export const LayoutComponentsDemo: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <Container maxWidth="7xl">
        <div className="space-y-12">
          {/* Page Header */}
          <div className="text-center">
            <Typography variant="display" className="mb-2">
              Layout Components
            </Typography>
            <Typography variant="body" color="muted">
              Cards, Containers, Dividers, Badges, and Avatars
            </Typography>
          </div>

          {/* Card Component */}
          <section className="space-y-6">
            <Typography variant="h2">Cards</Typography>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card variant="default">
                <Typography variant="h4" className="mb-2">
                  Default Card
                </Typography>
                <Typography variant="body" color="muted">
                  Standard card with default styling and border.
                </Typography>
              </Card>

              <Card variant="bordered">
                <Typography variant="h4" className="mb-2">
                  Bordered Card
                </Typography>
                <Typography variant="body" color="muted">
                  Card with a more prominent border.
                </Typography>
              </Card>

              <Card variant="elevated">
                <Typography variant="h4" className="mb-2">
                  Elevated Card
                </Typography>
                <Typography variant="body" color="muted">
                  Card with shadow for elevated appearance.
                </Typography>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card
                variant="interactive"
                onClick={() => alert('Card clicked!')}
              >
                <Typography variant="h4" className="mb-2">
                  Interactive Card
                </Typography>
                <Typography variant="body" color="muted">
                  Hover and click me! This card has hover effects.
                </Typography>
              </Card>

              <Card variant="elevated" padding="lg">
                <div className="flex items-start gap-4">
                  <Avatar
                    name="John Doe"
                    size="lg"
                    status="online"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Typography variant="h5">John Doe</Typography>
                      <Badge variant="primary" size="sm">
                        Pro
                      </Badge>
                    </div>
                    <Typography variant="bodySmall" color="muted">
                      Software Engineer
                    </Typography>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          {/* Divider Component */}
          <section className="space-y-6">
            <Typography variant="h2">Dividers</Typography>

            <Card>
              <Typography variant="h4">Horizontal Dividers</Typography>
              <Divider />
              <Typography variant="body" color="muted">
                Basic horizontal divider
              </Typography>
              <Divider label="OR" />
              <Typography variant="body" color="muted">
                Divider with centered label
              </Typography>
            </Card>
          </section>

          {/* Badge Component */}
          <section className="space-y-6">
            <Typography variant="h2">Badges</Typography>

            <Card>
              <Typography variant="h4" className="mb-4">
                Badge Variants
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
              </div>
            </Card>

            <Card>
              <Typography variant="h4" className="mb-4">
                Badges with Dots
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Badge dot variant="success">
                  Active
                </Badge>
                <Badge dot variant="warning">
                  Pending
                </Badge>
                <Badge dot variant="error">
                  Failed
                </Badge>
              </div>
            </Card>
          </section>

          {/* Avatar Component */}
          <section className="space-y-6">
            <Typography variant="h2">Avatars</Typography>

            <Card>
              <Typography variant="h4" className="mb-4">
                Avatar Sizes
              </Typography>
              <div className="flex flex-wrap items-end gap-4">
                <Avatar name="John Doe" size="xs" />
                <Avatar name="Jane Smith" size="sm" />
                <Avatar name="Bob Johnson" size="md" />
                <Avatar name="Alice Williams" size="lg" />
                <Avatar name="Charlie Brown" size="xl" />
              </div>
            </Card>

            <Card>
              <Typography variant="h4" className="mb-4">
                Avatar with Status
              </Typography>
              <div className="flex flex-wrap gap-4">
                <Avatar name="Online User" size="lg" status="online" />
                <Avatar name="Away User" size="lg" status="away" />
                <Avatar name="Busy User" size="lg" status="busy" />
                <Avatar name="Offline User" size="lg" status="offline" />
              </div>
            </Card>
          </section>

          {/* Combined Example */}
          <section className="space-y-6">
            <Typography variant="h2">Combined Example</Typography>

            <Card variant="elevated" padding="lg">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Avatar name="Sarah Connor" size="lg" status="online" />
                  <div>
                    <div className="flex items-center gap-2">
                      <Typography variant="h4">Sarah Connor</Typography>
                      <Badge variant="success" dot size="sm">
                        Active
                      </Badge>
                    </div>
                    <Typography variant="bodySmall" color="muted">
                      Posted 2 hours ago
                    </Typography>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Follow
                </Button>
              </div>

              <Typography variant="body" className="mb-4">
                Just completed an amazing project! 🎉
              </Typography>

              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="primary">#design</Badge>
                <Badge variant="secondary">#react</Badge>
              </div>

              <Divider />

              <div className="flex items-center gap-6 mt-4">
                <button className="flex items-center gap-2 text-gray-600 hover:text-primary-600">
                  <Heart className="h-5 w-5" />
                  <span className="text-sm">42</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-primary-600">
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-sm">8</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-primary-600">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </Card>
          </section>
        </div>
      </Container>
    </div>
  )
}

export default LayoutComponentsDemo
