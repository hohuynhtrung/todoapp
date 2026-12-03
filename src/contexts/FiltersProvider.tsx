import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { filtersApi } from "@/api/filters.api";
import ConfirmDialog from "@/components/app/ConfirmDialog";
import FilterDialog from "@/components/app/filters/FilterDialog";
import {
  FiltersContext,
  type FiltersContextValue,
  type FiltersStatus,
} from "./filters-context";
import { useToast } from "./toast-context";
import type { Filter, FilterInput } from "@/types/filter";

type DialogState =
  | { type: "add" }
  | { type: "edit"; filter: Filter }
  | { type: "delete"; filter: Filter }
  | null;

export function FiltersProvider({ children }: { children: ReactNode }) {
  const { show } = useToast();
  const navigate = useNavigate();
  const currentFilter = useMatch("/app/filter/:filterId");

  const [filters, setFilters] = useState<Filter[]>([]);
  const [status, setStatus] = useState<FiltersStatus>("loading");
  const [dialog, setDialog] = useState<DialogState>(null);

  useEffect(() => {
    let active = true;
    filtersApi
      .list()
      .then(({ filters }) => {
        if (active) {
          setFilters(filters);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      const { filters } = await filtersApi.list();
      setFilters(filters);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  const closeDialog = useCallback(() => setDialog(null), []);

  const createFilter = async (input: FilterInput) => {
    const { filter } = await filtersApi.create(input);
    setFilters((prev) => [...prev, filter]);
  };

  const updateFilter = async (id: string, patch: Partial<FilterInput>) => {
    const previous = filters.find((f) => f.id === id);
    if (!previous) return;
    setFilters((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    );
    try {
      const { filter } = await filtersApi.update(id, patch);
      setFilters((prev) => prev.map((f) => (f.id === id ? filter : f)));
    } catch (err) {
      setFilters((prev) => prev.map((f) => (f.id === id ? previous : f)));
      throw err;
    }
  };

  const toggleFavorite = async (filter: Filter) => {
    try {
      await updateFilter(filter.id, { isFavorite: !filter.isFavorite });
    } catch {
      show("Couldn’t update the filter. Please try again.", { tone: "error" });
    }
  };

  const deleteFilter = async (id: string) => {
    await filtersApi.remove(id);
    setFilters((prev) => prev.filter((f) => f.id !== id));
    if (currentFilter?.params.filterId === id)
      navigate("/app/filters-labels", { replace: true });
    show("Filter deleted");
  };

  const openAddFilter = useCallback(() => setDialog({ type: "add" }), []);
  const openEditFilter = useCallback(
    (filter: Filter) => setDialog({ type: "edit", filter }),
    [],
  );
  const openDeleteFilter = useCallback(
    (filter: Filter) => setDialog({ type: "delete", filter }),
    [],
  );

  const value = useMemo<FiltersContextValue>(
    () => ({
      filters,
      status,
      reload,
      toggleFavorite,
      openAddFilter,
      openEditFilter,
      openDeleteFilter,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters, status, reload, openAddFilter, openEditFilter, openDeleteFilter],
  );

  const deleting = dialog?.type === "delete" ? dialog.filter : null;

  return (
    <FiltersContext.Provider value={value}>
      {children}

      {dialog?.type === "add" && (
        <FilterDialog
          title="Add filter"
          submitLabel="Add"
          onClose={closeDialog}
          onSubmit={async (values) => {
            await createFilter(values);
            closeDialog();
          }}
        />
      )}

      {dialog?.type === "edit" && (
        <FilterDialog
          key={dialog.filter.id}
          title="Edit filter"
          submitLabel="Save"
          initial={{
            name: dialog.filter.name,
            query: dialog.filter.query,
            color: dialog.filter.color,
            isFavorite: dialog.filter.isFavorite,
          }}
          onClose={closeDialog}
          onSubmit={async (values) => {
            await updateFilter(dialog.filter.id, values);
            closeDialog();
          }}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete filter?"
          confirmLabel="Delete"
          onClose={closeDialog}
          onConfirm={async () => {
            await deleteFilter(deleting.id);
            closeDialog();
          }}
        >
          Are you sure you want to delete{" "}
          <strong className="text-[#202020]">{deleting.name}</strong>? Your
          tasks won’t be affected. This can’t be undone.
        </ConfirmDialog>
      )}
    </FiltersContext.Provider>
  );
}
