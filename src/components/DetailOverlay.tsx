"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { X, Book, Pencil, Ruler, Highlighter, Eraser, PenTool, StickyNote, Paperclip, Briefcase, Droplets } from "lucide-react";
import Image from "next/image";

interface DetailOverlayProps {
    item: any;
    onClose: () => void;
}

const DetailOverlay: React.FC<DetailOverlayProps> = ({ item, onClose }) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (item) {
            const tl = gsap.timeline();
            tl.to(overlayRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" })
                .fromTo(
                    imageRef.current,
                    { scale: 0.5, opacity: 0, y: 50 },
                    { scale: 1, opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" },
                    "-=0.3"
                )
                .fromTo(
                    contentRef.current?.children || [],
                    { opacity: 0, x: 30 },
                    { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
                    "-=0.5"
                );
        }
    }, [item]);

    const handleClose = () => {
        const tl = gsap.timeline({ onComplete: onClose });
        tl.to(contentRef.current?.children || [], { opacity: 0, x: 30, duration: 0.3, stagger: 0.05 })
            .to(imageRef.current, { scale: 0.5, opacity: 0, duration: 0.4 }, "-=0.2")
            .to(overlayRef.current, { opacity: 0, duration: 0.3 });
    };

    const getIcon = () => {
        const iconProps = { size: 160, strokeWidth: 1.2, color: '#1a1a1a' };
        switch (item.icon) {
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

    if (!item) return null;

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-md opacity-0 p-8 md:p-24"
        >
            <button
                onClick={handleClose}
                className="absolute top-8 right-8 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
                <X size={32} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full">
                <div
                    ref={imageRef}
                    className="relative aspect-square flex items-center justify-center rounded-[4rem] drop-shadow-3xl border border-white"
                    style={{ filter: item.filter, backgroundColor: item.color || '#ffffff' }}
                >
                    {item.image.startsWith('/') ? (
                        <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-contain drop-shadow-2xl"
                        />
                    ) : (
                        getIcon()
                    )}
                </div>

                <div ref={contentRef} className="flex flex-col justify-center space-y-6">
                    <span className="text-sm font-medium tracking-widest uppercase text-gray-500">
                        Premium Collection
                    </span>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900">
                        {item.name}
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">
                        {item.description}
                    </p>
                    <div className="pt-8 border-t border-gray-100">
                        <span className="text-3xl font-semibold text-gray-900">{item.price}</span>
                    </div>
                    <button className="mt-8 bg-black text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-800 transition-all transform hover:scale-105 active:scale-95">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DetailOverlay;
