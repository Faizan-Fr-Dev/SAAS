"use client";
import React, { useMemo, useRef, useState, useEffect } from "react";
import { cn } from "../lib/utlis";

export const BackgroundRippleEffect = () => {
  const [rows, setRows] = useState(10);
  const [cols, setCols] = useState(20);
  const [cellSize, setCellSize] = useState(60);
  const [clickedCell, setClickedCell] = useState(null);
  const [rippleKey, setRippleKey] = useState(0);
  const ref = useRef(null);

  // 🔹 Auto adjust grid based on screen size
  useEffect(() => {
    const updateGrid = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const size = Math.max(Math.min(width, height) / 20, 30); // responsive cell size
      setCellSize(size);
      setCols(Math.ceil(width / size));
      setRows(Math.ceil(height / size));
    };

    updateGrid();
    window.addEventListener("resize", updateGrid);
    return () => window.removeEventListener("resize", updateGrid);
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "fixed inset-0 h-screen w-screen overflow-hidden",
        "bg-black text-white",
        "[--cell-border-color:rgba(255,255,255,0.15)] [--cell-fill-color:rgba(255,255,255,0.05)]"
      )}
    >
      <div className="relative h-full w-full">
        <DivGrid
          key={`ripple-${rippleKey}`}
          rows={rows}
          cols={cols}
          cellSize={cellSize}
          borderColor="var(--cell-border-color)"
          fillColor="var(--cell-fill-color)"
          clickedCell={clickedCell}
          onCellClick={(row, col) => {
            setClickedCell({ row, col });
            setRippleKey((k) => k + 1);
          }}
          interactive
        />
      </div>
    </div>
  );
};

const DivGrid = ({
  className,
  rows = 8,
  cols = 30,
  cellSize = 56,
  borderColor,
  fillColor,
  clickedCell = null,
  onCellClick = () => {},
  interactive = true,
}) => {
  const cells = useMemo(
    () => Array.from({ length: rows * cols }, (_, idx) => idx),
    [rows, cols]
  );

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
    gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
    width: "100%",
    height: "100%",
  };

  return (
    <div className={cn("absolute inset-0 z-[1]", className)} style={gridStyle}>
      {cells.map((idx) => {
        const rowIdx = Math.floor(idx / cols);
        const colIdx = idx % cols;
        const distance = clickedCell
          ? Math.hypot(clickedCell.row - rowIdx, clickedCell.col - colIdx)
          : 0;
        const delay = clickedCell ? Math.max(0, distance * 45) : 0;
        const duration = 200 + distance * 70;

        const style = clickedCell
          ? { "--delay": `${delay}ms`, "--duration": `${duration}ms` }
          : {};

        return (
          <div
            key={idx}
            className={cn(
              "border-[0.5px] opacity-30 transition-all duration-150 will-change-transform",
              "hover:bg-blue-500 hover:opacity-90",
              clickedCell && "animate-cell-ripple [animation-fill-mode:none]",
              !interactive && "pointer-events-none"
            )}
            style={{
              backgroundColor: fillColor,
              borderColor: borderColor,
              ...style,
            }}
            onClick={
              interactive ? () => onCellClick?.(rowIdx, colIdx) : undefined
            }
          />
        );
      })}
    </div>
  );
};
