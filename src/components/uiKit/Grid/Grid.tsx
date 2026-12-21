import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react'

interface GridProps extends HTMLAttributes<HTMLDivElement> {
    display?: CSSProperties["flex"]
    direction?: CSSProperties["flexDirection"]
    justifyContent?: CSSProperties["justifyContent"]
    alignItems?: CSSProperties["alignItems"]
    gap?: CSSProperties["gap"]
    flexWrap?: CSSProperties["flexWrap"];
    width?: CSSProperties["width"]
    height?: CSSProperties["height"]
}

const Grid = forwardRef<HTMLDivElement, GridProps>(
    (
        {
            display = "flex",
            direction = "row",
            justifyContent = "flex-start",
            alignItems = "stretch",
            gap = 0,
            flexWrap = "wrap",
            width = "100%",
            height,
            style,
            children,
            ...props
        },
        ref
    ) => {
        return (
            <div
                ref={ref}
                {...props}
                style={{
                    display: "flex",
                    flexDirection: direction,
                    justifyContent: justifyContent,
                    alignItems: alignItems,
                    gap,
                    flexWrap: flexWrap,
                    width,
                    height,
                    ...style,
                }}
            >
                {children}
            </div>
        )
    }
)

Grid.displayName = "Grid"

export default Grid