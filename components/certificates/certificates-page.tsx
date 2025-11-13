"use client";

import { Header } from "@/components/dashboard/header";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Award, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const certificates = [
  {
    id: 1,
    courseName: "React Fundamentals",
    issueDate: "2024-12-15",
    certificateId: "CERT-2024-001",
    status: "Active",
  },
  {
    id: 2,
    courseName: "Digital Marketing Pro",
    issueDate: "2024-11-20",
    certificateId: "CERT-2024-002",
    status: "Active",
  },
];

export default function CertificatesPage() {
  const hasCertificates = certificates.length > 0;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-auto">
          <main className="p-8 space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                My Certificates
              </h1>
              <p className="text-muted-foreground">
                {hasCertificates
                  ? `You have ${certificates.length} certificate${
                      certificates.length !== 1 ? "s" : ""
                    }`
                  : "Complete courses to earn certificates"}
              </p>
            </div>

            {/* Certificates List or Empty State */}
            {hasCertificates ? (
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        {/* Certificate Icon */}
                        <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Award className="w-7 h-7 text-primary" />
                        </div>

                        {/* Certificate Details */}
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-2">
                            {cert.courseName}
                          </h3>
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <p>
                              Certificate ID:{" "}
                              <span className="font-mono text-foreground">
                                {cert.certificateId}
                              </span>
                            </p>
                            <p>
                              Issued on:{" "}
                              <span className="text-foreground">
                                {new Date(cert.issueDate).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  }
                                )}
                              </span>
                            </p>
                          </div>
                          <Badge className="mt-3 bg-primary/10 text-primary hover:bg-primary/20">
                            {cert.status}
                          </Badge>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 bg-transparent"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 bg-transparent"
                        >
                          <Share2 className="w-4 h-4" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-16 text-center border border-border rounded-xl bg-card/50">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No Certificates Yet
                </h3>
                <p className="text-muted-foreground max-w-md mb-6">
                  Complete your enrolled courses to earn certificates and
                  showcase your achievements
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  <Award className="w-4 h-4" />
                  Browse Courses
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
