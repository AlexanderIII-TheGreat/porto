import go from '@iconify-icons/logos/go'
import python from '@iconify-icons/logos/python'
import javascript from '@iconify-icons/logos/javascript'
import typescript from '@iconify-icons/logos/typescript-icon'
import php from '@iconify-icons/logos/php'
import rust from '@iconify-icons/logos/rust'
import react from '@iconify-icons/logos/react'
import next from '@iconify-icons/logos/nextjs-icon'
import vue from '@iconify-icons/logos/vue'
import laravel from '@iconify-icons/logos/laravel'
import mysql from '@iconify-icons/logos/mysql-icon'
import redis from '@iconify-icons/logos/redis'
import aws from '@iconify-icons/logos/aws'
import gcp from '@iconify-icons/logos/google-cloud'
import azure from '@iconify-icons/logos/microsoft-azure'
import linux from '@iconify-icons/logos/linux-tux'
import docker from '@iconify-icons/logos/docker-icon'
import nginx from '@iconify-icons/logos/nginx'
import google from '@iconify-icons/logos/google-icon'
import ibm from '@iconify-icons/logos/ibm'
import github from '@iconify-icons/logos/github-icon'
import linkedin from '@iconify-icons/logos/linkedin-icon'
import whatsapp from '@iconify-icons/logos/whatsapp-icon'
import instagram from '@iconify-icons/logos/instagram-icon'
import facebook from '@iconify-icons/logos/facebook'
import threads from '@iconify-icons/logos/threads-icon'
import extra from '../assets/brands.json'
import asean from '../assets/asean-foundation.png'
import hacktiv8 from '../assets/hacktiv8.png'
import bnsp from '../assets/bnsp.png'

const logos = {
  Go: go, Python: python, JavaScript: javascript, TypeScript: typescript, PHP: php,
  Rust: rust, React: react, 'Next.js': next, 'Vue.js': vue, Laravel: laravel, MySQL: mysql,
  Redis: redis, AWS: aws, 'Google Cloud': gcp, 'Tencent Cloud': extra.icons.tencentcloud,
  Azure: azure, Linux: linux, Docker: docker, Nginx: nginx, Google: google, IBM: ibm,
  GitHub: github, LinkedIn: linkedin, WhatsApp: whatsapp, Instagram: instagram,
  Facebook: facebook, Threads: threads, Cisco: extra.icons['cisco-light'], Kaggle: extra.icons.kaggle,
}

const sources = { 'ASEAN Foundation': asean, HACKTIV8: hacktiv8, BNSP: bnsp }
for (const [name, icon] of Object.entries(logos)) {
  const {width = extra.width, height = extra.height, body} = icon
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${width} ${height}">${body}</svg>`
  sources[name] = 'data:image/svg+xml,' + encodeURIComponent(svg)
}

export default function BrandIcon({name, size = 32}) {
  return <img className="brand-icon" data-brand={name} alt="" width={size} height={size} src={sources[name]} />
}
