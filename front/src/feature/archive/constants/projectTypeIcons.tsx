/**
 * Project Type Icon Mappings
 * Maps project type IDs to react-icons components
 */

import {
  FiGlobe,
  FiSmartphone,
  FiActivity,
  FiBarChart2,
  FiCpu,
  FiMoreHorizontal,
} from 'react-icons/fi'
import { IoGameController } from 'react-icons/io5'
import { SiBitcoin } from 'react-icons/si'

export const PROJECT_TYPE_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  'web-app': FiGlobe,
  mobile: FiSmartphone,
  iot: FiCpu,
  blockchain: SiBitcoin,
  'ai-agent': FiActivity,
  game: IoGameController,
  'data-viz': FiBarChart2,
  other: FiMoreHorizontal,
}
