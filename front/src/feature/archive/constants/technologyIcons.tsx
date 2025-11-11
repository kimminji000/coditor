/**
 * Technology Icon Mappings
 * Maps technology IDs to react-icons components
 */

import { FaJava } from 'react-icons/fa'
import {
  SiReact,
  SiVuedotjs,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiSpring,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiDocker,
  SiKubernetes,
  SiAmazon,
  SiGooglecloud,
  SiTensorflow,
  SiPytorch,
  SiOpenai,
  SiChainlink,
} from 'react-icons/si'

export const TECHNOLOGY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  react: SiReact,
  vue: SiVuedotjs,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  python: SiPython,
  java: FaJava,
  springboot: SiSpring,
  express: SiExpress,
  fastapi: SiFastapi,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  redis: SiRedis,
  docker: SiDocker,
  k8s: SiKubernetes,
  aws: SiAmazon,
  gcp: SiGooglecloud,
  tensorflow: SiTensorflow,
  pytorch: SiPytorch,
  langchain: SiChainlink,
  openai: SiOpenai,
}
