'use client'
import Link from "next/link"

export  default function HOME() {
  return (<div>

<Link href={'/stream'}>
<button className="bg-pink-900 hover:bg-amber-50">start stream </button>
</Link>

  </div>)
}