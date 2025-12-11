import React, { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getSubmissions } from "@/lib/storage";
import { Submission } from "@/types/quiz";
import { Download, Search, Users, Trophy, Clock, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  useEffect(() => {
    const data = getSubmissions();
    setSubmissions(data.sort((a, b) => 
      new Date(b.finishedAt).getTime() - new Date(a.finishedAt).getTime()
    ));
  }, []);

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      const matchesSearch =
        sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.regNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.department.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDate = !dateFilter || 
        format(new Date(sub.finishedAt), "yyyy-MM-dd") === dateFilter;
      
      return matchesSearch && matchesDate;
    });
  }, [submissions, searchTerm, dateFilter]);

  const stats = useMemo(() => {
    if (submissions.length === 0) return { total: 0, avgScore: 0, avgTime: 0 };
    
    const total = submissions.length;
    const avgScore = Math.round(
      submissions.reduce((sum, s) => sum + (s.totalCorrect / s.totalQuestions) * 100, 0) / total
    );
    const avgTime = Math.round(
      submissions.reduce((sum, s) => sum + s.totalTime, 0) / total
    );
    
    return { total, avgScore, avgTime };
  }, [submissions]);

  const handleExportCSV = () => {
    const headers = [
      "Name",
      "Reg No",
      "Department",
      "Started At",
      "Finished At",
      "Score",
      "Total Time (s)",
      "Questions Details"
    ];

    const rows = filteredSubmissions.map((sub) => [
      sub.name,
      sub.regNo,
      sub.department,
      format(new Date(sub.startedAt), "yyyy-MM-dd HH:mm:ss"),
      format(new Date(sub.finishedAt), "yyyy-MM-dd HH:mm:ss"),
      `${sub.totalCorrect}/${sub.totalQuestions}`,
      sub.totalTime.toString(),
      sub.answers.map((a, i) => `Q${i + 1}:${a.isCorrect ? "✓" : "✗"}(${a.timeTaken}s)`).join(" | ")
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const timestamp = format(new Date(), "yyyyMMdd_HHmm");
    link.href = URL.createObjectURL(blob);
    link.download = `mscquiz_submissions_${timestamp}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="hover:bg-secondary"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold terminal-text">Admin Panel</h1>
              <p className="text-muted-foreground font-mono text-sm">
                MSC Quiz Submissions Dashboard
              </p>
            </div>
          </div>
          <Button
            onClick={handleExportCSV}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono"
            disabled={filteredSubmissions.length === 0}
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-border bg-card/80 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Attempts</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border bg-card/80 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-terminal-amber/10">
                  <Trophy className="w-6 h-6 text-terminal-amber" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono">{stats.avgScore}%</p>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border bg-card/80 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono">{stats.avgTime}s</p>
                  <p className="text-sm text-muted-foreground">Avg. Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-border bg-card/80 backdrop-blur-sm mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, reg no, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-secondary/50 border-border"
                />
              </div>
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="md:w-48 bg-secondary/50 border-border"
              />
            </div>
          </CardContent>
        </Card>

        {/* Submissions Table */}
        <Card className="border-border bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-mono">
              Submissions ({filteredSubmissions.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredSubmissions.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="font-mono">No submissions found</p>
                <p className="text-sm mt-1">Submissions will appear here after users complete the quiz.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="font-mono">Name</TableHead>
                      <TableHead className="font-mono">Reg No</TableHead>
                      <TableHead className="font-mono">Department</TableHead>
                      <TableHead className="font-mono">Score</TableHead>
                      <TableHead className="font-mono">Time</TableHead>
                      <TableHead className="font-mono">Completed</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubmissions.map((sub) => (
                      <TableRow key={sub.id} className="border-border">
                        <TableCell className="font-medium">{sub.name}</TableCell>
                        <TableCell className="font-mono text-sm">{sub.regNo}</TableCell>
                        <TableCell>{sub.department}</TableCell>
                        <TableCell>
                          <span className="font-mono font-bold text-primary">
                            {sub.totalCorrect}/{sub.totalQuestions}
                          </span>
                          <span className="text-muted-foreground text-sm ml-2">
                            ({Math.round((sub.totalCorrect / sub.totalQuestions) * 100)}%)
                          </span>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{sub.totalTime}s</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {format(new Date(sub.finishedAt), "MMM d, yyyy HH:mm")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;
