import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useParentChildren } from '@/hooks/useParentChildren';
import { UserPlus, Trash2, Loader2, Users, Mail } from 'lucide-react';

const ManageParents = () => {
  const { athletes, isLoading, linkParent, unlinkParent } = useParentChildren();
  const [emails, setEmails] = useState<Record<string, string>>({});
  const [linking, setLinking] = useState<Record<string, boolean>>({});
  const [unlinking, setUnlinking] = useState<Record<string, boolean>>({});

  const handleLink = async (athleteId: string) => {
    const email = emails[athleteId]?.trim();
    if (!email) return;
    setLinking(prev => ({ ...prev, [athleteId]: true }));
    const ok = await linkParent(athleteId, email);
    if (ok) setEmails(prev => ({ ...prev, [athleteId]: '' }));
    setLinking(prev => ({ ...prev, [athleteId]: false }));
  };

  const handleUnlink = async (parentId: string, athleteId: string) => {
    const key = `${parentId}-${athleteId}`;
    setUnlinking(prev => ({ ...prev, [key]: true }));
    await unlinkParent(parentId, athleteId);
    setUnlinking(prev => ({ ...prev, [key]: false }));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (athletes.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-xl">
        <Users className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
        <p className="text-muted-foreground">No athletes yet.</p>
        <p className="text-xs text-muted-foreground mt-1">Add athletes and then link their parents here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Manage Parent Access</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Link a parent's account to an athlete so they can view their child's performances.
          Parents must first create an account with the <strong>Parent</strong> role.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {athletes.map(athlete => (
          <Card key={athlete.athleteId} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-3 text-base">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-sm">
                    {athlete.athleteName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold leading-tight">{athlete.athleteName}</p>
                  {athlete.athleteSport && (
                    <p className="text-xs text-muted-foreground font-normal">{athlete.athleteSport}</p>
                  )}
                </div>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              {/* Existing parents */}
              {athlete.parents.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Linked Parents
                  </p>
                  {athlete.parents.map(parent => {
                    const key = `${parent.parentId}-${athlete.athleteId}`;
                    return (
                      <div
                        key={parent.parentId}
                        className="flex items-center justify-between p-2.5 bg-muted/40 rounded-lg"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Avatar className="h-7 w-7 shrink-0">
                            <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-bold">
                              {parent.parentName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{parent.parentName}</p>
                            {parent.parentEmail && (
                              <p className="text-xs text-muted-foreground truncate">{parent.parentEmail}</p>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                          disabled={unlinking[key]}
                          onClick={() => handleUnlink(parent.parentId, athlete.athleteId)}
                        >
                          {unlinking[key]
                            ? <Loader2 className="h-3 w-3 animate-spin" />
                            : <Trash2 className="h-3 w-3" />
                          }
                        </Button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">No parents linked yet.</p>
              )}

              {/* Add parent by email */}
              <div className="pt-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5">
                  Add Parent
                </p>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="parent@email.com"
                      className="pl-8 h-8 text-sm"
                      value={emails[athlete.athleteId] ?? ''}
                      onChange={e => setEmails(prev => ({ ...prev, [athlete.athleteId]: e.target.value }))}
                      onKeyDown={e => e.key === 'Enter' && handleLink(athlete.athleteId)}
                    />
                  </div>
                  <Button
                    size="sm"
                    className="h-8 gap-1.5 shrink-0"
                    disabled={!emails[athlete.athleteId]?.trim() || linking[athlete.athleteId]}
                    onClick={() => handleLink(athlete.athleteId)}
                  >
                    {linking[athlete.athleteId]
                      ? <Loader2 className="h-3 w-3 animate-spin" />
                      : <UserPlus className="h-3 w-3" />
                    }
                    Link
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">
                  Enter the email address the parent used to sign up.
                </p>
              </div>

              {athlete.parents.length > 0 && (
                <div className="flex items-center gap-1.5 pt-1">
                  <Badge variant="secondary" className="text-xs gap-1">
                    <Users className="h-3 w-3" />
                    {athlete.parents.length} parent{athlete.parents.length !== 1 ? 's' : ''} linked
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ManageParents;
