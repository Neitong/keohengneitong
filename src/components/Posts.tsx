import { PostSummary } from "@/lib/posts";
import { formatDate, formatViews } from "@/lib/utils";
import { Calendar, Clock, Edit3, Eye } from "lucide-react";
import Link from "next/link";
import T from "./T";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";

const MAX_TAGS_DISPLAYED = 3;

interface Props {
  posts: PostSummary[];
}

export default function Posts({ posts }: Props) {
  return (
    posts.length > 0 && (
      <Card className="overflow-hidden">
        <ul className="divide-y divide-border">
          {posts.map((post) => {
            const viewCount = typeof post.views === "number" ? post.views : 0;
            return (
              <li key={post.slug} className="group">
                <Link href={`/blog/${post.slug}`} className="block">
                  <article className="p-6 transition-colors hover:bg-muted/30">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      {/* Content Section */}
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center gap-2">
                          <h3 className="line-clamp-2 min-h-[2.5em] text-lg font-semibold leading-tight transition-colors group-hover:text-primary">
                            {post.title}
                          </h3>

                          {/* Draft badge */}
                          {post.draft && (
                            <Badge className="bg-orange-500 text-xs text-white">
                              <T en="Draft" km="សេចក្តីព្រាង" />
                            </Badge>
                          )}
                        </div>

                        <p className="mb-3 line-clamp-2 min-h-[3.25em] text-sm leading-relaxed text-muted-foreground">
                          {post.summary ?? ""}
                        </p>

                        {/* Tags */}
                        <div className="flex min-h-6 flex-wrap gap-1.5">
                          {post.tags
                            ?.slice(0, MAX_TAGS_DISPLAYED)
                            .map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="px-2 py-1 text-xs font-medium"
                              >
                                {tag}
                              </Badge>
                            ))}
                          {(post.tags?.length ?? 0) > MAX_TAGS_DISPLAYED && (
                            <Badge
                              variant="outline"
                              className="px-2 py-1 text-xs"
                            >
                              +{post.tags.length - MAX_TAGS_DISPLAYED}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Metadata Section */}
                      <div className="flex flex-shrink-0 flex-col items-start gap-2 text-sm text-muted-foreground sm:items-end">
                        {/* Date Information */}
                        {post.publishedAt && (
                          <div className="flex items-center gap-1.5">
                            {post.updatedAt ? (
                              <>
                                <Edit3 className="h-3.5 w-3.5" />
                                <span className="font-medium">
                                  <T en="Updated" km="កែប្រែ" />
                                </span>
                                <span>
                                  <T
                                    en={formatDate(post.updatedAt)}
                                    km={formatDate(post.updatedAt, "km-KH")}
                                  />
                                </span>
                              </>
                            ) : (
                              <>
                                <Calendar className="h-3.5 w-3.5" />
                                <span>
                                  <T
                                    en={formatDate(post.publishedAt)}
                                    km={formatDate(post.publishedAt, "km-KH")}
                                  />
                                </span>
                              </>
                            )}
                          </div>
                        )}

                        {/* Reading Time */}
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          <span>
                            <T
                              en={`${post.readingTime} read`}
                              km={`អាន ${post.readingTime.replace(/ ?min(ute)?s?/, " នាទី")}`}
                            />
                          </span>
                        </div>

                        {/* Views */}
                        <div className="flex items-center gap-1.5">
                          <Eye className="h-3.5 w-3.5" />
                          <span>
                            {formatViews(viewCount)}{" "}
                            <T en="views" km="ទស្សនា" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>
    )
  );
}
