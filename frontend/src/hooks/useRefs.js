import { useEffect, useState } from 'react'
import api from '../services/api'
export default function useRefs() {
  const [categories, setC] = useState([])
  const [fokontany, setF] = useState([])
  useEffect(() => {
    api.get('/categories').then((r) => setC(r.data))
    api.get('/fokontany').then((r) => setF(r.data))
  }, [])
  return { categories, fokontany }
}
