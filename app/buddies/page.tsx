"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/auth";
import { DashboardLayout, PageHeader } from "@/components/layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  Search,
  UserPlus,
  Clock,
  Check,
  X,
  Video,
  MessageCircle,
} from "lucide-react";
import { buddyService } from "@/services";
import { StudyBuddy, BuddyRequest } from "@/types";
import { useAuthStore } from "@/store/auth-store";
import { useToast } from "@/hooks/use-toast";
import { getInitials } from "@/lib/utils";

export default function BuddiesPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const [myBuddies, setMyBuddies] = useState<StudyBuddy[]>([]);
  const [pendingRequests, setPendingRequests] = useState<BuddyRequest[]>([]);
  const [matches, setMatches] = useState<StudyBuddy[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingBuddies, setLoadingBuddies] = useState(true);
  const [loadingPending, setLoadingPending] = useState(true);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [sendingRequestTo, setSendingRequestTo] = useState<number | null>(null);
  const [respondingTo, setRespondingTo] = useState<number | null>(null);

  useEffect(() => {
    async function loadBuddiesAndPending() {
      try {
        const [buddies, pending] = await Promise.all([
          buddyService.getMyBuddies(),
          buddyService.getPendingRequests(),
        ]);
        setMyBuddies(buddies);
        setPendingRequests(pending);
      } catch (err: any) {
        error("Failed to load buddies", err.message);
      } finally {
        setLoadingBuddies(false);
        setLoadingPending(false);
      }
    }

    loadBuddiesAndPending();
  }, [error]);

  const loadMatches = async () => {
    setLoadingMatches(true);
    try {
      const data = await buddyService.findMatches({ limit: 12 });
      setMatches(data);
    } catch (err: any) {
      error("Failed to find matches", err.message);
    } finally {
      setLoadingMatches(false);
    }
  };

  const handleSendRequest = async (receiverId: number) => {
    setSendingRequestTo(receiverId);
    try {
      await buddyService.sendRequest({ receiverId });
      success("Request sent", "They'll see your request in pending");
      setMatches((prev) => prev.filter((m) => m.userId !== receiverId));
    } catch (err: any) {
      error("Failed to send request", err.response?.data?.error || err.message);
    } finally {
      setSendingRequestTo(null);
    }
  };

  const handleAccept = async (matchId: number) => {
    setRespondingTo(matchId);
    try {
      const { buddy } = await buddyService.acceptRequest(matchId);
      setMyBuddies((prev) => [...prev, buddy]);
      setPendingRequests((prev) => prev.filter((r) => r.id !== matchId));
      success("Request accepted", `You're now connected with ${buddy.firstName}`);
    } catch (err: any) {
      error("Failed to accept request", err.message);
    } finally {
      setRespondingTo(null);
    }
  };

  const handleReject = async (matchId: number) => {
    setRespondingTo(matchId);
    try {
      await buddyService.rejectRequest(matchId);
      setPendingRequests((prev) => prev.filter((r) => r.id !== matchId));
      success("Request declined", "");
    } catch (err: any) {
      error("Failed to reject request", err.message);
    } finally {
      setRespondingTo(null);
    }
  };

  const currentUserId = user?.id;
  const incomingPending = currentUserId
    ? pendingRequests.filter((r) => r.receiverId === currentUserId)
    : [];
  const outgoingPending = currentUserId
    ? pendingRequests.filter((r) => r.senderId === currentUserId)
    : [];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <PageHeader
          title="Study Buddies"
          description="Find and connect with learners who share your goals"
          actions={
            <Button onClick={() => router.push("/sessions/new")}>
              <Video className="mr-2 h-4 w-4" />
              Schedule Session
            </Button>
          }
        />

        <Tabs defaultValue="find" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="find">Find Buddies</TabsTrigger>
            <TabsTrigger value="my">My Buddies</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
          </TabsList>

          {/* Find Buddies */}
          <TabsContent value="find" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Find compatible study partners</CardTitle>
                <CardDescription>
                  Browse learners with similar goals and roadmaps. Send a
                  request to connect.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button onClick={loadMatches} disabled={loadingMatches}>
                    {loadingMatches ? "Finding..." : "Find Matches"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {loadingMatches ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div>
                          <Skeleton className="h-5 w-32" />
                          <Skeleton className="h-4 w-24 mt-2" />
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            ) : matches.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Users className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    Find your study buddies
                  </h3>
                  <p className="text-sm text-muted-foreground text-center max-w-sm mb-6">
                    Click "Find Matches" to see learners with similar goals.
                    You can filter by roadmap later.
                  </p>
                  <Button onClick={loadMatches}>Find Matches</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matches
                  .filter(
                    (m) =>
                      !searchQuery ||
                      `${m.firstName} ${m.lastName} ${m.username}`
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase())
                  )
                  .map((match) => (
                    <Card key={match.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={match.avatarUrl} />
                              <AvatarFallback>
                                {getInitials(
                                  `${match.firstName} ${match.lastName}`
                                )}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <CardTitle className="text-base">
                                {match.firstName} {match.lastName}
                              </CardTitle>
                              <CardDescription>@{match.username}</CardDescription>
                            </div>
                          </div>
                          {match.matchScore !== undefined && (
                            <Badge variant="secondary">
                              {match.matchScore}% match
                            </Badge>
                          )}
                        </div>
                        {match.commonGoals?.length ? (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {match.commonGoals.slice(0, 3).map((goal) => (
                              <Badge key={goal} variant="outline" className="text-xs">
                                {goal}
                              </Badge>
                            ))}
                          </div>
                        ) : null}
                      </CardHeader>
                      <CardContent>
                        <Button
                          className="w-full"
                          size="sm"
                          onClick={() => handleSendRequest(match.userId)}
                          disabled={sendingRequestTo === match.userId}
                        >
                          {sendingRequestTo === match.userId ? (
                            "Sending..."
                          ) : (
                            <>
                              <UserPlus className="mr-2 h-4 w-4" />
                              Send Request
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            )}
          </TabsContent>

          {/* My Buddies */}
          <TabsContent value="my" className="space-y-4">
            {loadingBuddies ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i}>
                    <CardContent className="flex items-center gap-4 py-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <Skeleton className="h-5 w-40" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : myBuddies.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Users className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    No buddies yet
                  </h3>
                  <p className="text-sm text-muted-foreground text-center max-w-sm mb-6">
                    Find matches and send requests. When they accept, they'll
                    appear here.
                  </p>
                  <Button onClick={() => router.push("/sessions/new")}>
                    Find Study Buddies
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {myBuddies.map((buddy) => (
                  <Card key={buddy.id}>
                    <CardContent className="flex items-center justify-between py-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={buddy.avatarUrl} />
                          <AvatarFallback>
                            {getInitials(
                              `${buddy.firstName} ${buddy.lastName}`
                            )}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">
                            {buddy.firstName} {buddy.lastName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            @{buddy.username}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            router.push(
                              `/sessions/new?buddyId=${buddy.userId}`
                            )
                          }
                        >
                          <Video className="mr-2 h-4 w-4" />
                          Session
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Pending Requests */}
          <TabsContent value="pending" className="space-y-4">
            {loadingPending ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Card key={i}>
                    <CardContent className="py-4">
                      <Skeleton className="h-12 w-48" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : pendingRequests.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Clock className="h-16 w-16 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    No pending requests
                  </h3>
                  <p className="text-sm text-muted-foreground text-center max-w-sm">
                    Incoming and outgoing buddy requests will show here.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {incomingPending.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium mb-3">Incoming</h3>
                    <div className="space-y-4">
                      {incomingPending.map((request) => {
                        const other = request.sender;
                        return (
                          <Card key={request.id}>
                            <CardContent className="flex items-center justify-between py-4">
                              <div className="flex items-center gap-4">
                                <Avatar className="h-10 w-10">
                                  <AvatarImage src={other?.avatarUrl} />
                                  <AvatarFallback>
                                    {getInitials(
                                      `${other?.firstName || ""} ${other?.lastName || ""}`.trim() || "?"
                                    )}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">
                                    {other?.firstName} {other?.lastName}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    @{other?.username} • Wants to connect
                                  </p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => handleAccept(request.id)}
                                  disabled={respondingTo === request.id}
                                >
                                  <Check className="mr-2 h-4 w-4" />
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleReject(request.id)}
                                  disabled={respondingTo === request.id}
                                >
                                  <X className="mr-2 h-4 w-4" />
                                  Reject
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                )}
                {outgoingPending.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium mb-3">Outgoing</h3>
                    <div className="space-y-4">
                      {outgoingPending.map((request) => {
                        const other = request.receiver;
                        return (
                          <Card key={request.id}>
                            <CardContent className="flex items-center justify-between py-4">
                              <div className="flex items-center gap-4">
                                <Avatar className="h-10 w-10">
                                  <AvatarImage src={other?.avatarUrl} />
                                  <AvatarFallback>
                                    {getInitials(
                                      `${other?.firstName || ""} ${other?.lastName || ""}`.trim() || "?"
                                    )}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">
                                    {other?.firstName} {other?.lastName}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    @{other?.username} • Request sent
                                  </p>
                                </div>
                              </div>
                              <Badge variant="outline">Pending</Badge>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                )}
                {incomingPending.length === 0 && outgoingPending.length === 0 && (
                  <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                      No pending requests.
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
