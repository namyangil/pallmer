"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { useGesture } from "@use-gesture/react";
import { Book, Pencil, Ruler, Highlighter, Eraser, PenTool, StickyNote, Paperclip, Briefcase, Droplets } from "lucide-react";

interface ProductItemProps {
    id: number;
    image: string;
    initialX: number;
    initialY: number;
    rotation: number;
    filter?: string;
    color?: string;
    icon?: string;
    onClick: (id: number) => void;
}

const ProductItem: React.FC<ProductItemProps> = ({ id, image, initialX, initialY, rotation, filter, color, icon, onClick }) => {
    const itemRef = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: initialX, y: initialY });
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        // Entrance animation: Pop from center
        gsap.fromTo(
            itemRef.current,
            { scale: 0, opacity: 0, x: 0, y: 0 },
            {
                scale: 1,
                opacity: 1,
                x: initialX,
                y: initialY,
                rotation: rotation,
                duration: 1.2,
                ease: "back.out(1.7)",
                delay: id * 0.1,
                onComplete: () => {
                    setPos({ x: initialX, y: initialY });
                }
            }
        );
    }, [id, initialX, initialY, rotation]);

    const bind = useGesture({
        onDrag: ({ offset: [x, y], dragging, event }: any) => {
            event.stopPropagation();
            setIsDragging(dragging);

            // Update state and visual immediately
            setPos({ x: initialX + x, y: initialY + y });
            gsap.to(itemRef.current, {
                x: initialX + x,
                y: initialY + y,
                duration: 0.1,
                ease: "power2.out"
            });
        },
        onDragStart: ({ event }: any) => {
            event.stopPropagation();
            gsap.to(itemRef.current, { scale: 1.05, duration: 0.2, zIndex: 100 });
        },
        onDragEnd: ({ event }: any) => {
            event.stopPropagation();
            gsap.to(itemRef.current, { scale: 1, duration: 0.2, zIndex: 1 });
        }
    }, {
        drag: {
            from: () => [pos.x - initialX, pos.y - initialY],
        }
    });

    const handleClick = (e: React.MouseEvent) => {
        if (!isDragging) {
            onClick(id);
        }
    };

    const getIcon = () => {
        const iconProps = { size: 64, strokeWidth: 1.5, color: '#1a1a1a' };
        switch (icon) {
            case 'book': return <Book {...iconProps} />;
            case 'pencil': return <Pencil {...iconProps} />;
            case 'ruler': return <Ruler {...iconProps} />;
            case 'marker': return <Highlighter {...iconProps} />;
            case 'eraser': return <Eraser {...iconProps} />;
            case 'pen': return <PenTool {...iconProps} />;
            case 'note': return <StickyNote {...iconProps} />;
            case 'clip': return <Paperclip {...iconProps} />;
            case 'case': return <Briefcase {...iconProps} />;
            case 'ink': return <Droplets {...iconProps} />;
            default: return <Book {...iconProps} />;
        }
    };

    return (
        <div
            {...bind()}
            ref={itemRef}
            className={`absolute cursor-grab active:cursor-grabbing touch-none select-none`}
            style={{
                width: "180px",
                height: "180px",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%)`,
            }}
            onMouseEnter={() => !isDragging && gsap.to(itemRef.current, { scale: 1.1, rotation: rotation + 5, duration: 0.3 })}
            onMouseLeave={() => !isDragging && gsap.to(itemRef.current, { scale: 1, rotation: rotation, duration: 0.3 })}
            onClick={handleClick}
        >
            <div
                className="w-full h-full relative drop-shadow-2xl rounded-3xl flex flex-col items-center justify-center p-6 transition-colors border border-white/50 backdrop-blur-sm"
                style={{ filter, backgroundColor: color || '#ffffff' }}
            >
                <div className="mb-4">{getIcon()}</div>
                <span className="text-[10px] font-bold tracking-widest uppercase opacity-40 text-center leading-tight">
                    {image}
                </span>
            </div>
        </div>
    );
};

export default ProductItem;
