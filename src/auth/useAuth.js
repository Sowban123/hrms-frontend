import { getUser } from './authProvider'

export default function useAuth() {
  return getUser()
}
