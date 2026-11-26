"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

export default function Page() {
  const t = useTRPC();
  const helloQuery = useQuery(
    t.helloworld.world.queryOptions({ text: "linus kang" }),
  );
  return <h1> Hello world, {helloQuery.data?.hi}</h1>;
}
