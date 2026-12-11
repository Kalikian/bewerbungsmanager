"use client";

import { Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/http";
import PageHeader from "@/components/layout/page-header";
import ApplicationsTable from "@/components/applications/table/applications-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ApplicationsPage() {
  const router = useRouter();

  // simple client-side guard
  useEffect(() => {
    if (!getToken()) router.replace("/");
  }, [router]);

  return (
    <main id="main" className="px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          title="Applications"
          description="Track, organize and manage your software engineering applications"
        />
        <div className="pt-2">
          <Button asChild>
            <Link href="/applications/new/">Add Application</Link>
          </Button>
        </div>
      </div>

      <div className="mt-6">
        <Suspense fallback={<p>Loading applications...</p>}>
          <ApplicationsTable />
        </Suspense>
      </div>
    </main>
  );
}
