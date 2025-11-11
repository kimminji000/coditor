import React, { useState } from 'react'
import {
  Button,
  Input,
  Select,
  Checkbox,
  RadioGroup,
  Switch,
  Typography,
  Spinner,
} from '@components/common'
import { Plus, Search, Mail } from 'lucide-react'

/**
 * Design System Demo Page
 * Showcases all design system components and their variants
 */
export const DesignSystemDemo: React.FC = () => {
  const [inputValue, setInputValue] = useState('')
  const [selectValue, setSelectValue] = useState('')
  const [checkboxChecked, setCheckboxChecked] = useState(false)
  const [radioValue, setRadioValue] = useState('option1')
  const [switchChecked, setSwitchChecked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Typography */}
        <section className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
          <Typography variant="h2" className="mb-6">
            Typography
          </Typography>

          <div className="space-y-4">
            <Typography variant="display">Display Text</Typography>
            <Typography variant="h1">Heading 1</Typography>
            <Typography variant="h2">Heading 2</Typography>
            <Typography variant="h3">Heading 3</Typography>
            <Typography variant="h4">Heading 4</Typography>
            <Typography variant="h5">Heading 5</Typography>
            <Typography variant="h6">Heading 6</Typography>
            <Typography variant="bodyLarge">Body Large - Lorem ipsum dolor sit amet</Typography>
            <Typography variant="body">Body - Lorem ipsum dolor sit amet</Typography>
            <Typography variant="bodySmall">Body Small - Lorem ipsum dolor sit amet</Typography>
            <Typography variant="caption">Caption Text</Typography>
            <Typography variant="code">const code = &quot;example&quot;</Typography>
          </div>

          <div className="mt-6 space-y-4">
            <Typography variant="h4">Typography Colors</Typography>
            <Typography color="primary">Primary Color Text</Typography>
            <Typography color="secondary">Secondary Color Text</Typography>
            <Typography color="success">Success Color Text</Typography>
            <Typography color="warning">Warning Color Text</Typography>
            <Typography color="error">Error Color Text</Typography>
            <Typography color="muted">Muted Color Text</Typography>
          </div>
        </section>

        {/* Buttons */}
        <section className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
          <Typography variant="h2" className="mb-6">
            Buttons
          </Typography>

          <div className="space-y-6">
            <div>
              <Typography variant="h4" className="mb-4">Variants</Typography>
              <div className="flex flex-wrap gap-4">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </div>

            <div>
              <Typography variant="h4" className="mb-4">Sizes</Typography>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="xs">Extra Small</Button>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button size="xl">Extra Large</Button>
              </div>
            </div>

            <div>
              <Typography variant="h4" className="mb-4">With Icons</Typography>
              <div className="flex flex-wrap gap-4">
                <Button leftIcon={<Plus className="h-5 w-5" />}>Add Project</Button>
                <Button variant="outline" rightIcon={<Search className="h-5 w-5" />}>
                  Search
                </Button>
                <Button variant="secondary" leftIcon={<Mail className="h-5 w-5" />}>
                  Send Email
                </Button>
              </div>
            </div>

            <div>
              <Typography variant="h4" className="mb-4">States</Typography>
              <div className="flex flex-wrap gap-4">
                <Button disabled>Disabled</Button>
                <Button
                  isLoading={isLoading}
                  onClick={() => {
                    setIsLoading(true)
                    setTimeout(() => setIsLoading(false), 2000)
                  }}
                >
                  {isLoading ? 'Loading...' : 'Click to Load'}
                </Button>
                <Button fullWidth>Full Width Button</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Form Inputs */}
        <section className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
          <Typography variant="h2" className="mb-6">
            Form Inputs
          </Typography>

          <div className="space-y-6 max-w-2xl">
            <div>
              <Typography variant="h4" className="mb-4">Input</Typography>
              <div className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="Enter your email"
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  helperText="We'll never share your email"
                />

                <Input
                  label="Search"
                  placeholder="Search..."
                  leftIcon={<Search className="h-5 w-5" />}
                />

                <Input
                  label="Error State"
                  error="This field is required"
                />
              </div>
            </div>

            <div>
              <Typography variant="h4" className="mb-4">Select</Typography>
              <Select
                label="Choose Category"
                placeholder="Select a category"
                options={[
                  { value: 'web', label: 'Web Development' },
                  { value: 'mobile', label: 'Mobile Development' },
                  { value: 'design', label: 'UI/UX Design' },
                  { value: 'data', label: 'Data Science' },
                ]}
                value={selectValue}
                onChange={e => setSelectValue(e.target.value)}
                helperText="Choose your project category"
              />
            </div>

            <div>
              <Typography variant="h4" className="mb-4">Checkbox</Typography>
              <div className="space-y-3">
                <Checkbox
                  label="Accept terms and conditions"
                  description="By checking this, you agree to our terms"
                  checked={checkboxChecked}
                  onChange={e => setCheckboxChecked(e.target.checked)}
                />
                <Checkbox label="Disabled checkbox" disabled />
                <Checkbox label="Checked disabled" checked disabled />
              </div>
            </div>

            <div>
              <Typography variant="h4" className="mb-4">Radio Group</Typography>
              <RadioGroup
                label="Choose a plan"
                name="plan"
                options={[
                  {
                    value: 'option1',
                    label: 'Free Plan',
                    description: 'Perfect for getting started',
                  },
                  {
                    value: 'option2',
                    label: 'Pro Plan',
                    description: 'For professional developers',
                  },
                  {
                    value: 'option3',
                    label: 'Enterprise',
                    description: 'For large teams',
                  },
                ]}
                value={radioValue}
                onChange={e => setRadioValue(e.target.value)}
                helperText="Choose the plan that fits your needs"
              />
            </div>

            <div>
              <Typography variant="h4" className="mb-4">Switch</Typography>
              <div className="space-y-4">
                <Switch
                  label="Enable notifications"
                  description="Receive updates about your projects"
                  checked={switchChecked}
                  onChange={e => setSwitchChecked(e.target.checked)}
                />
                <Switch label="Dark mode" size="sm" />
                <Switch label="Large switch" size="lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Spinner */}
        <section className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
          <Typography variant="h2" className="mb-6">
            Spinner
          </Typography>

          <div className="flex flex-wrap items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <Spinner size="xs" />
              <Typography variant="caption">Extra Small</Typography>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="sm" />
              <Typography variant="caption">Small</Typography>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="md" />
              <Typography variant="caption">Medium</Typography>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="lg" />
              <Typography variant="caption">Large</Typography>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="xl" />
              <Typography variant="caption">Extra Large</Typography>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <Spinner color="primary" />
              <Typography variant="caption">Primary</Typography>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner color="secondary" />
              <Typography variant="caption">Secondary</Typography>
            </div>
            <div className="flex flex-col items-center gap-2 bg-gray-800 p-4 rounded">
              <Spinner color="white" />
              <Typography variant="caption" className="text-white">White</Typography>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner color="gray" />
              <Typography variant="caption">Gray</Typography>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default DesignSystemDemo
