"use client";

import React, { useState, useRef } from "react";
import { useDrag } from "@use-gesture/react";
import ProductItem from "./ProductItem";

const PRODUCTS = [
    { id: 1, image: "Note", x: -280, y: -220, rotation: -10, icon: "book", color: "#fef9c3", name: "Premium Linen Notebook", description: "최고급 리넨 커버와 미색 내지로 구성된 품격 있는 공책", price: "₩18,000" },
    { id: 2, image: "Pencil", x: 280, y: -180, rotation: 15, icon: "pencil", color: "#e5e7eb", name: "Graphite Pencil Set", description: "부드러운 필기감을 자랑하는 전문가용 흑연 연필 세트", price: "₩12,000" },
    { id: 3, image: "Ruler", x: -320, y: 180, rotation: -5, icon: "ruler", color: "#ffedd5", name: "Vintage Brass Ruler", description: "시간이 흐를수록 깊이를 더하는 황동 소재의 빈티지 자", price: "₩24,000" },
    { id: 4, image: "Marker", x: 350, y: 250, rotation: 12, icon: "marker", color: "#fee2e2", name: "Felt-Tip Marker", description: "선명한 발색과 정교한 끝 처리가 특징인 싸인펜", price: "₩3,500" },
    { id: 5, image: "Eraser", x: 20, y: -400, rotation: -20, icon: "eraser", color: "#ffffff", name: "Soft Block Eraser", description: "종이 손상 없이 깔끔하게 지워지는 소프트 블록 지우개", price: "₩1,500" },
    { id: 6, image: "Pen", x: -50, y: 400, rotation: 8, icon: "pen", color: "#f1f5f9", name: "Signature Fountain Pen", description: "나만의 기록을 완성하는 클래식한 디자인의 만년필", price: "₩85,000" },
    { id: 7, image: "Sticky", x: -550, y: 0, rotation: -12, icon: "note", color: "#fef08a", name: "Pastel Sticky Notes", description: "아이디어를 즉각적으로 기록할 수 있는 파스텔톤 점착 메모지", price: "₩4,000" },
    { id: 8, image: "Clip", x: 550, y: -50, rotation: 25, icon: "clip", color: "#f8fafc", name: "Minimalist Paperclip", description: "서류를 정갈하게 잡아주는 무광 메탈 페이퍼 클립", price: "₩2,500" },
    { id: 9, image: "Case", x: -200, y: -550, rotation: 5, icon: "case", color: "#fef3c7", name: "Leather Pen Case", description: "소중한 필기구를 보호하는 핸드메이드 가죽 필통", price: "₩42,000" },
    { id: 10, image: "Ink", x: 150, y: 550, rotation: -15, icon: "ink", color: "#dbeafe", name: "Deep Sea Ink", description: "바다의 깊은 색감을 담은 프리미엄 만년필 잉크", price: "₩22,000" },
    { id: 11, image: "Sharpener", x: -600, y: -350, rotation: 10, icon: "pencil", color: "#ffcfd2", name: "Compact Sharpener", description: "연필 끝을 정교하게 다듬어주는 콤팩트 연필깎이", price: "₩4,500" },
    { id: 12, image: "Tape", x: 650, y: 300, rotation: -18, icon: "clip", color: "#cfdbfd", name: "Invisible Tape", description: "붙인 티가 나지 않는 깔끔한 인비저블 테이프", price: "₩3,000" },
    { id: 13, image: "Planner", x: -450, y: 450, rotation: 7, icon: "book", color: "#dbcdf0", name: "Daily Planner", description: "하루의 일정을 체계적으로 관리해주는 데일리 플래너", price: "₩15,000" },
    { id: 14, image: "Compass", x: 400, y: -550, rotation: -12, icon: "ruler", color: "#f1f2f6", name: "Precision Compass", description: "정확한 원을 그릴 수 있는 전문가용 컴퍼스", price: "₩8,000" },
    { id: 15, image: "Highlighter", x: -750, y: 200, rotation: 20, icon: "marker", color: "#ccffcc", name: "Neon Highlighter", description: "중요한 내용을 돋보이게 하는 네온 하이라이터", price: "₩2,000" },
    { id: 16, image: "Glue", x: 750, y: -400, rotation: -5, icon: "ink", color: "#fff0f3", name: "Quick-Dry Glue", description: "빠르게 건조되어 깔끔하게 붙일 수 있는 스틱 풀", price: "₩1,800" },
    { id: 17, image: "Scissors", x: 0, y: 700, rotation: 30, icon: "case", color: "#e2e2e2", name: "Ergonomic Scissors", description: "손의 피로를 최소화하는 인체공학적 가위", price: "₩9,500" },
    { id: 18, image: "Binder", x: 850, y: 100, rotation: -10, icon: "book", color: "#f8edeb", name: "Hard Cover Binder", description: "문서를 튼튼하게 보관해주는 하드 커버 바인더", price: "₩6,500" },
    { id: 19, image: "Magnifier", x: -850, y: -200, rotation: 15, icon: "pencil", color: "#edf2fb", name: "Desk Magnifier", description: "작은 글씨도 선명하게 보여주는 데스크 확대경", price: "₩12,000" },
    { id: 20, image: "Calculator", x: 300, y: 750, rotation: -5, icon: "case", color: "#e0f2f1", name: "Scientific Calculator", description: "복잡한 계산도 빠르게 처리하는 전문가용 계산기", price: "₩35,000" },
];

interface CanvasProps {
    onSelectItem: (item: any) => void;
}

const Canvas: React.FC<CanvasProps> = ({ onSelectItem }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const bind = useDrag(({ offset: [ox, oy] }) => {
        setOffset({ x: ox, y: oy });
    }, {
        pointer: { capture: false }, // Allows child elements to handle their own pointer events
    });

    return (
        <div
            {...bind()}
            ref={containerRef}
            className="w-full h-screen bg-[#f8f8f8] overflow-hidden relative touch-none cursor-grab active:cursor-grabbing"
        >
            <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{
                    transform: `translate(${offset.x}px, ${offset.y}px)`,
                }}
            >
                <div className="absolute w-[4000px] h-[4000px] opacity-10 pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                        backgroundSize: '100px 100px'
                    }}
                />

                <div className="relative w-full h-full pointer-events-auto">
                    {PRODUCTS.map((prod) => (
                        <ProductItem
                            key={prod.id}
                            id={prod.id}
                            image={prod.image}
                            icon={prod.icon}
                            color={prod.color}
                            initialX={prod.x}
                            initialY={prod.y}
                            rotation={prod.rotation}
                            onClick={() => onSelectItem(prod)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Canvas;
