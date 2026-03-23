import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockUsers, mockAthletes, mockQualificationStandards } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Navigate } from 'react-router-dom';
import { Search, Users, Activity, Target, Shield } from 'lucide-react';

const AdminPage = () => {
  const { isAuthorized } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  if (!isAuthorized(['admin'])) {
    return <Navigate to="/dashboard" />;
  }

  const term = searchTerm.toLowerCase();
  const filteredUsers = mockUsers.filter(u =>
    u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)
  );
  const filteredAthletes = mockAthletes.filter(a =>
    a.name.toLowerCase().includes(term) || a.sport.toLowerCase().includes(term)
  );
  const filteredStandards = mockQualificationStandards.filter(s =>
    s.event.toLowerCase().includes(term)
  );

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Shield className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold">Admin Panel</h1>
        </div>
        <p className="text-muted-foreground text-sm">Manage users, athletes, and qualification standards</p>
      </header>

      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search across all sections..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
        />
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="users" className="gap-2">
            <Users className="h-4 w-4" />
            Users ({filteredUsers.length})
          </TabsTrigger>
          <TabsTrigger value="athletes" className="gap-2">
            <Activity className="h-4 w-4" />
            Athletes ({filteredAthletes.length})
          </TabsTrigger>
          <TabsTrigger value="standards" className="gap-2">
            <Target className="h-4 w-4" />
            Standards ({filteredStandards.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          {filteredUsers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredUsers.map(user => (
                <Card key={user.id} className="hover:shadow-md transition-all">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                          {user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">{user.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                      <Badge variant="secondary" className="capitalize text-xs">{user.role}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState text="No users found" />
          )}
        </TabsContent>

        <TabsContent value="athletes" className="space-y-4">
          {filteredAthletes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAthletes.map(athlete => (
                <Card key={athlete.id} className="hover:shadow-md transition-all">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                          {athlete.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">{athlete.name}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          <Badge variant="outline" className="text-xs">Age {athlete.age}</Badge>
                          <Badge variant="outline" className="text-xs capitalize">{athlete.gender}</Badge>
                          <Badge variant="outline" className="text-xs">{athlete.sport}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState text="No athletes found" />
          )}
        </TabsContent>

        <TabsContent value="standards" className="space-y-4">
          {filteredStandards.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStandards.map(standard => (
                <Card key={standard.id} className="hover:shadow-md transition-all">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{standard.event}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Age Group</span>
                      <span className="font-medium">{standard.ageGroup}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Gender</span>
                      <span className="font-medium capitalize">{standard.gender}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Level</span>
                      <span className="font-medium capitalize">{standard.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Threshold</span>
                      <span className="font-medium">{standard.threshold} {standard.unit}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState text="No standards found" />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

const EmptyState = ({ text }: { text: string }) => (
  <div className="text-center py-12 border-2 border-dashed rounded-xl">
    <p className="text-muted-foreground text-sm">{text}</p>
  </div>
);

export default AdminPage;
