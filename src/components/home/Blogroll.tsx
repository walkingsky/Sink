import { useTranslation } from 'react-i18next'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import blogrolllinks from '@/data/blogrolllinks.json'

interface Blogroll {
  title: string
  name: string
  content: string
  url: string
  favicon: string
}

const typedBlogrolllinks = blogrolllinks as Blogroll[]

export function HomeBlogroll() {
  const { t } = useTranslation()

  return (
    <section className="space-y-6">
      <div className="mx-auto max-w-xl space-y-1.5 text-center">
        <h2 className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
          {t('home.blogroll.title')}
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          {t('home.blogroll.subtitle')}
        </p>
      </div>

      <div className="-m-0.5 columns-1 gap-3 sm:columns-2 lg:columns-3">
        {typedBlogrolllinks.map((blogroll) => (
          <div key={blogroll.url} className="break-inside-avoid p-0.5 pb-3.5">
            <a
              href={blogroll.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              aria-label={`${blogroll.title} (${blogroll.name})`}
              className="block rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Card size="sm" className="transition-colors hover:bg-accent/50">
                <CardContent className="grid grid-cols-[auto_1fr] gap-3">
                  <Avatar className="size-8">
                    <AvatarImage
                      alt={blogroll.title}
                      src={`/${blogroll.favicon}`}
                      loading="lazy"
                    />
                    <AvatarFallback>{blogroll.title.slice(0, 2)}</AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium">{blogroll.title}</h3>
                    <span className="block truncate font-mono text-xs text-muted-foreground">
                      {blogroll.name}
                    </span>
                    <blockquote className="mt-2.5">
                      <p className="text-sm text-pretty text-foreground/90">
                        {blogroll.content}
                      </p>
                    </blockquote>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
