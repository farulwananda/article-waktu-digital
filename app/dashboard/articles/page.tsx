import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { DataTable } from '@/components/admin/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';
import { Eye, Trash2 } from 'lucide-react';

type Article = {
  id: string;
  topic: string;
  status: string;
  createdAt: Date;
  wordCount: number;
};

interface ArticlesPageProps {
  articles: Article[];
}

export default async function ArticlesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  // Fetch user's articles from Usage table or create Article model
  // For now, we'll show a placeholder table
  const articles: Article[] = [];

  const columns: ColumnDef<Article>[] = [
    {
      accessorKey: 'topic',
      header: 'Topic',
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue('topic')}</div>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge variant={row.getValue('status') === 'completed' ? 'success' : 'secondary'}>
          {row.getValue('status')}
        </Badge>
      ),
    },
    {
      accessorKey: 'wordCount',
      header: 'Word Count',
    },
    {
      accessorKey: 'createdAt',
      header: 'Created',
      cell: ({ row }) => formatDate(row.getValue('createdAt')),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="destructive" size="sm">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Article History</h1>
        <p className="text-muted-foreground">
          View and manage your generated articles
        </p>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">My Articles</h2>
              <p className="text-sm text-muted-foreground">
                Total {articles.length} article{articles.length !== 1 ? 's' : ''} generated
              </p>
            </div>
          </div>
        </div>
        <div className="p-6">
          {articles.length > 0 ? (
            <DataTable columns={columns} data={articles} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles yet. Start by generating your first article!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
