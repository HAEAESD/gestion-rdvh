import { Stack } from "expo-router";
import { useEffect } from "react";
import { useStore } from "./src/store";
import { registerPush } from "./src/notif/push";
import { registerPushToken } from "./src/api/client";

export default function App(){
  const load = useStore(s=>s.load);
  const loadZones = useStore(s=>s.loadZones);
  const live = useStore(s=>s.connectLive);

  useEffect(()=>{
    (async ()=>{
      await load({status:'active'});
      await loadZones();
      live();
      const token = await registerPush();
      if (token) await registerPushToken(token);
    })();
  },[]);

  return <Stack screenOptions={{ headerShown:false }} />;
}