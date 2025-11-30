'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import {
  AllCommunityModule,
  ModuleRegistry,
  ColDef,
  GridReadyEvent,
  CellValueChangedEvent,
  SelectionChangedEvent,
  GridApi,
} from 'ag-grid-community';
import { GridToolbar } from './grid-toolbar';
import { hcmDarkTheme } from './grid-theme';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

export interface HCMDataGridProps<T> {
  rowData: T[];
  columnDefs: ColDef<T>[];
  moduleName: string;
  moduleId: string;
  onRowsChange?: (rows: T[]) => void;
  onRowSelected?: (row: T | null) => void;
  onValidationRequest?: () => void;
  onGenerateRequest?: () => void;
  onAddRow?: () => void;
  onDeleteRows?: (ids: string[]) => void;
  enableAIGeneration?: boolean;
  enableAIValidation?: boolean;
  enableSearch?: boolean;
  pagination?: boolean;
  paginationPageSize?: number;
  rowSelection?: 'single' | 'multiple';
  defaultColDef?: Partial<ColDef<T>>;
  getRowId?: (data: T) => string;
}

export function HCMDataGrid<T extends { id: string; createdBy?: 'ai' | 'user' }>({
  rowData,
  columnDefs,
  moduleName,
  moduleId,
  onRowsChange,
  onRowSelected,
  onValidationRequest,
  onGenerateRequest,
  onAddRow,
  onDeleteRows,
  enableAIGeneration = true,
  enableAIValidation = true,
  enableSearch = true,
  pagination = true,
  paginationPageSize = 25,
  rowSelection = 'multiple',
  defaultColDef: customDefaultColDef,
  getRowId,
}: HCMDataGridProps<T>) {
  const gridRef = useRef<AgGridReact<T>>(null);
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [quickFilterText, setQuickFilterText] = useState('');

  const defaultColDef = useMemo<ColDef<T>>(
    () => ({
      flex: 1,
      minWidth: 100,
      editable: true,
      filter: true,
      sortable: true,
      resizable: true,
      ...customDefaultColDef,
    }),
    [customDefaultColDef]
  );

  const theme = useMemo(() => hcmDarkTheme, []);

  const aiGeneratedCount = useMemo(
    () => rowData.filter((row) => row.createdBy === 'ai').length,
    [rowData]
  );

  const onGridReady = useCallback((event: GridReadyEvent<T>) => {
    event.api.sizeColumnsToFit();
  }, []);

  const onCellValueChanged = useCallback(
    (event: CellValueChangedEvent<T>) => {
      if (onRowsChange && gridRef.current) {
        const allRows: T[] = [];
        gridRef.current.api.forEachNode((node) => {
          if (node.data) allRows.push(node.data);
        });
        onRowsChange(allRows);
      }
    },
    [onRowsChange]
  );

  const onSelectionChanged = useCallback(
    (event: SelectionChangedEvent<T>) => {
      const selected = event.api.getSelectedRows();
      setSelectedRows(selected);
      if (onRowSelected) {
        onRowSelected(selected.length === 1 ? selected[0] : null);
      }
    },
    [onRowSelected]
  );

  const handleExport = useCallback(() => {
    gridRef.current?.api.exportDataAsCsv({
      fileName: `${moduleId}-export-${new Date().toISOString().split('T')[0]}.csv`,
    });
  }, [moduleId]);

  const handleDelete = useCallback(() => {
    if (onDeleteRows && selectedRows.length > 0) {
      const ids = selectedRows.map((row) => row.id);
      onDeleteRows(ids);
      setSelectedRows([]);
    }
  }, [onDeleteRows, selectedRows]);

  const handleQuickFilterChange = useCallback((value: string) => {
    setQuickFilterText(value);
    gridRef.current?.api.setGridOption('quickFilterText', value);
  }, []);

  return (
    <div className="flex flex-col h-full bg-card rounded-lg border border-border overflow-hidden">
      <GridToolbar
        moduleName={moduleName}
        selectedCount={selectedRows.length}
        totalCount={rowData.length}
        aiGeneratedCount={aiGeneratedCount}
        enableAIGeneration={enableAIGeneration}
        enableAIValidation={enableAIValidation}
        enableSearch={enableSearch}
        searchValue={quickFilterText}
        onSearchChange={handleQuickFilterChange}
        onGenerateClick={onGenerateRequest}
        onValidateClick={onValidationRequest}
        onExportClick={handleExport}
        onAddClick={onAddRow}
        onDeleteClick={handleDelete}
      />

      <div className="flex-1 min-h-0">
        <AgGridReact<T>
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          theme={theme}
          rowSelection={rowSelection}
          pagination={pagination}
          paginationPageSize={paginationPageSize}
          paginationPageSizeSelector={[10, 25, 50, 100]}
          onGridReady={onGridReady}
          onCellValueChanged={onCellValueChanged}
          onSelectionChanged={onSelectionChanged}
          animateRows={true}
          rowHeight={44}
          headerHeight={48}
          suppressRowClickSelection={true}
          rowMultiSelectWithClick={true}
          getRowId={getRowId ? (params) => getRowId(params.data!) : undefined}
        />
      </div>
    </div>
  );
}
