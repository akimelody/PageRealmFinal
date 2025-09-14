import { useEffect, useState } from "react";
import api from "@/api/client";

/** 取得目前登入者（與隊友後端 /api/user/me 對齊） */
export default function useCurrentUser() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    let mounted = true;
    api.get('/user/me').then(res => {
      if (mounted) setUser(res.data);
    }).catch(() => {
      if (mounted) setUser(null);
    });
    return () => { mounted = false; };
  }, []);
  return user;
}
