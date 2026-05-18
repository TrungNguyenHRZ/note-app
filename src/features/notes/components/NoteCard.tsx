import * as React from "react";
import { Hash, Pin, Star, Trash2 } from "lucide-react";
import type { Note } from "@/types/notes";
import { Card } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";

export function NoteCard({
  note,
  onTogglePin,
  onToggleFavorite,
  onClick,
  onDelete,
}: {
  note: Note;
  onTogglePin: (id: Note["id"]) => void;
  onToggleFavorite: (id: Note["id"]) => void;
  onClick?: () => void;
  onDelete?: (id: Note["id"]) => void;
}) {
  const [deleteOpen, setDeleteOpen] = React.useState<boolean>(false);

  const cardProps = onClick
    ? {
        role: "button" as const,
        tabIndex: 0,
        onClick,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") onClick();
        },
        "aria-label": `Edit note: ${note.title}`,
      }
    : {};

  return (
    <>
      <Card
        {...cardProps}
        className={[
          "relative p-4 transition-colors",
          "hover:bg-card/30 hover:border-border/80",
          "shadow-none",
          onClick
            ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            : "",
        ].join(" ")}
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5">
            <Hash className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-sm font-semibold">{note.title}</h3>

              <div className="ml-auto flex items-center gap-1">
                {note.pinned ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-foreground hover:bg-muted/30"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTogglePin(note.id);
                        }}
                        aria-label="Unpin note"
                      >
                        <Pin className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Pinned</TooltipContent>
                  </Tooltip>
                ) : (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:bg-muted/30"
                        onClick={(e) => {
                          e.stopPropagation();
                          onTogglePin(note.id);
                        }}
                        aria-label="Pin note"
                      >
                        <Pin className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Pin</TooltipContent>
                  </Tooltip>
                )}

                {note.favorite ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-foreground hover:bg-muted/30"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(note.id);
                        }}
                        aria-label="Remove from favorites"
                      >
                        <Star className="h-4 w-4 fill-current" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Favorite</TooltipContent>
                  </Tooltip>
                ) : (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:bg-muted/30"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(note.id);
                        }}
                        aria-label="Add to favorites"
                      >
                        <Star className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Favorite</TooltipContent>
                  </Tooltip>
                )}

                {onDelete ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteOpen(true);
                        }}
                        aria-label="Delete note"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Delete</TooltipContent>
                  </Tooltip>
                ) : null}
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {note.content || "—"}
            </p>

            <div className="mt-3 text-[11px] text-muted-foreground">
              {new Date(note.updatedAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "2-digit",
              })}
            </div>
          </div>
        </div>
      </Card>

      {onDelete ? (
        <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <DialogContent className="w-full max-w-md">
            <DialogHeader>
              <DialogTitle>Delete note?</DialogTitle>
              <DialogDescription>
                This will permanently remove the note from this device.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={() => setDeleteOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="ghost"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => {
                  onDelete(note.id);
                  setDeleteOpen(false);
                }}
              >
                Delete
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      ) : null}
    </>
  );
}
