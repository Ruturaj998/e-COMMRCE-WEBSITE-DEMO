import { Skeleton } from "@/components/ui/skeleton";
export default function Loading() { return <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-20 md:grid-cols-4">{Array.from({ length: 8 }).map((_, index) => <div key={index}><Skeleton className="aspect-[3/4]" /><Skeleton className="mt-4 h-5" /><Skeleton className="mt-2 h-4 w-1/2" /></div>)}</div>; }
