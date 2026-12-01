'use client';

import { useState, useRef } from 'react';

const CATEGORIES = [
    { id: 'All', label: 'All Talent', icon: '✦' },
    { id: 'fashion', label: 'Fashion & Style', icon: '👗' },
    { id: 'tech', label: 'Tech & AI', icon: '💻' },
    { id: 'fitness', label: 'Fitness & Wellness', icon: '⚡' },
    { id: 'beauty', label: 'Beauty & Editorial', icon: '💄' },
    { id: 'travel', label: 'Travel & Drone', icon: '✈️' },
    { id: 'culinary', label: 'Food & Culinary', icon: '🍳' },
    { id: 'podcast', label: 'Standup & Podcast', icon: '🎙️' },
];

const PRICE_TIERS = [
    { id: 'all', label: 'All Budgets' },
    { id: 'under10k', label: 'Under ₹10,000' },
    { id: 'above10k', label: '₹10,000 - ₹25,000+' },
];

const CITIES = ['All', 'Mumbai', 'Delhi NCR', 'Bengaluru', 'Pune', 'Jaipur', 'Chennai'];

const CATALOG_ITEMS = [
    {
        id: 'tech',
        type: 'creator',
        name: 'Vikram Sehgal',
        niche: 'Tech & AI',
        city: 'Delhi NCR',
        reach: '320K',
        price: '₹15,000',
        priceNum: 15000,
        formats: ['youtube', 'reels'],
        clayImg: '/assets/creators/clay_tech.jpg',
        reelGif: '/assets/creators/tech.gif',
        category: 'tech',
        badge: 'Flagship Tech',
    },
    {
        id: 'rack',
        type: 'object',
        name: 'Studio Wardrobe',
        niche: 'Editorial Fits',
        city: 'Mumbai',
        reach: 'Lookbook',
        price: 'Wardrobe',
        priceNum: 0,
        formats: ['stills', 'lookbook'],
        clayImg: '/assets/creators/clay_rack.jpg',
        category: 'fashion',
        badge: 'Wardrobe Rack',
    },
    {
        id: 'bag',
        type: 'object',
        name: 'Caramel Duffel',
        niche: 'Luxury Leather',
        city: 'Jaipur',
        reach: 'Editorial',
        price: 'Prop Kit',
        priceNum: 0,
        formats: ['stills', 'props'],
        clayImg: '/assets/creators/clay_bag.jpg',
        category: 'fashion',
        badge: 'Accessories',
    },
    {
        id: 'fashion',
        type: 'creator',
        name: 'Ananya Rao',
        niche: 'Fashion & Style',
        city: 'Mumbai',
        reach: '184K',
        price: '₹8,000',
        priceNum: 8000,
        formats: ['reels', 'stills', 'ugc'],
        clayImg: '/assets/creators/clay_fashion.jpg',
        reelGif: '/assets/creators/fashion.gif',
        category: 'fashion',
        badge: 'Top Fashion',
    },
    {
        id: 'beauty',
        type: 'creator',
        name: 'Meher Kaur',
        niche: 'Editorial & Beauty',
        city: 'Jaipur',
        reach: '142K',
        price: '₹9,500',
        priceNum: 9500,
        formats: ['reels', 'stills', 'ugc'],
        clayImg: '/assets/creators/clay_beauty.jpg',
        reelGif: '/assets/creators/beauty.gif',
        category: 'beauty',
        badge: 'Clean Beauty',
    },
    {
        id: 'travel',
        type: 'creator',
        name: 'Sanya Kapoor',
        niche: 'Travel & Drone',
        city: 'Mumbai',
        reach: '220K',
        price: '₹11,000',
        priceNum: 11000,
        formats: ['reels', 'youtube', 'drone'],
        clayImg: '/assets/creators/clay_travel.jpg',
        reelGif: '/assets/creators/travel.gif',
        category: 'travel',
        badge: '4K Drone',
    },
    {
        id: 'fitness',
        type: 'creator',
        name: 'Rohan Kulkarni',
        niche: 'Fitness & Wellness',
        city: 'Bengaluru',
        reach: '58K',
        price: '₹4,500',
        priceNum: 4500,
        formats: ['reels', 'ugc'],
        clayImg: '/assets/creators/clay_fitness.jpg',
        reelGif: '/assets/creators/fitness.gif',
        category: 'fitness',
        badge: 'Raw UGC',
    },
    {
        id: 'gaming',
        type: 'creator',
        name: 'Aditya Nair',
        niche: 'Gaming & Esports',
        city: 'Chennai',
        reach: '410K',
        price: '₹18,000',
        priceNum: 18000,
        formats: ['youtube', 'streams'],
        clayImg: '/assets/creators/clay_tech.jpg',
        reelGif: '/assets/creators/gaming.gif',
        category: 'gaming',
        badge: 'Esports Rigs',
    },
    {
        id: 'sneakers',
        type: 'object',
        name: 'Designer Sneakers',
        niche: 'Streetwear Stills',
        city: 'Bengaluru',
        reach: 'Drop Prop',
        price: 'Footwear',
        priceNum: 0,
        formats: ['stills', 'props'],
        clayImg: '/assets/creators/clay_sneakers.jpg',
        category: 'fashion',
        badge: 'Streetwear',
    },
    {
        id: 'culinary',
        type: 'creator',
        name: 'Priya Deshmukh',
        niche: 'Food & Culinary',
        city: 'Pune',
        reach: '96K',
        price: '₹5,000',
        priceNum: 5000,
        formats: ['reels', 'ugc', 'asmr'],
        clayImg: '/assets/creators/clay_food.jpg',
        reelGif: '/assets/creators/food.gif',
        category: 'culinary',
        badge: 'Cafe & ASMR',
    },
    {
        id: 'podcast',
        type: 'creator',
        name: 'Kabir Malhotra',
        niche: 'Standup & Podcast',
        city: 'Delhi NCR',
        reach: '88K',
        price: '₹7,000',
        priceNum: 7000,
        formats: ['youtube', 'reels', 'audio'],
        clayImg: '/assets/creators/clay_podcast.jpg',
        reelGif: '/assets/creators/podcast.gif',
        category: 'podcast',
        badge: 'Hinglish Humor',
    },
    {
        id: 'join',
        type: 'cta',
        name: 'Join Kalakaar',
        niche: 'Zero Agency Cut',
        city: 'India',
        reach: '100% Direct',
        price: '0% Fee',
        priceNum: 0,
        formats: ['reels', 'youtube', 'stills'],
        category: 'all',
        badge: 'Open Roster',
    },
];

export default function ClayDioramaCatalog() {
    const [searchQuery, setSearchQuery] = useState('');
    const [is3DMode, setIs3DMode] = useState(true);
    const [hoveredCell, setHoveredCell] = useState(null);
    const [activeReel, setActiveReel] = useState(null);

    // Functional Filter States
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedFormat, setSelectedFormat] = useState('all'); // 'all' | 'reels' | 'youtube' | 'stills'
    const [selectedPrice, setSelectedPrice] = useState('all'); // 'all' | 'under10k' | 'above10k'
    const [selectedCity, setSelectedCity] = useState('All');
    const [openDropdown, setOpenDropdown] = useState(null); // 'category' | 'price' | 'location' | null

    // Canonical isometric angle matching reference screenshot:
    const viewportRef = useRef(null);
    const [rot, setRot] = useState({ x: 8, y: -18 });

    const handleMouseMove = (e) => {
        if (!is3DMode || typeof window === 'undefined' || window.innerWidth < 1024 || !viewportRef.current) return;
        const rect = viewportRef.current.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;

        const targetY = -18 + normX * 14;
        const targetX = 8 - normY * 10;
        setRot({ x: targetX, y: targetY });
    };

    const handleMouseLeave = () => {
        setRot({ x: 8, y: -18 });
    };

    // Filter Logic
    const filteredItems = CATALOG_ITEMS.filter((item) => {
        // Category Filter
        if (selectedCategory !== 'All' && item.category !== 'all' && item.category !== selectedCategory) {
            return false;
        }

        // Format Filter (Reels / YouTube / Stills)
        if (selectedFormat === 'reels' && !item.formats?.includes('reels')) return false;
        if (selectedFormat === 'youtube' && !item.formats?.includes('youtube')) return false;
        if (selectedFormat === 'stills' && !item.formats?.includes('stills')) return false;

        // Price Filter
        if (selectedPrice === 'under10k' && item.priceNum && item.priceNum >= 10000) return false;
        if (selectedPrice === 'above10k' && item.priceNum && item.priceNum < 10000) return false;

        // City Filter
        if (selectedCity !== 'All' && item.city && !item.city.toLowerCase().includes(selectedCity.toLowerCase())) {
            return false;
        }

        // Search Query
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            return (
                item.name.toLowerCase().includes(q) ||
                item.niche.toLowerCase().includes(q) ||
                item.city.toLowerCase().includes(q)
            );
        }
        return true;
    });

    const isAnyFilterActive = selectedCategory !== 'All' || selectedFormat !== 'all' || selectedPrice !== 'all' || selectedCity !== 'All' || searchQuery !== '';

    const resetFilters = () => {
        setSelectedCategory('All');
        setSelectedFormat('all');
        setSelectedPrice('all');
        setSelectedCity('All');
        setSearchQuery('');
        setOpenDropdown(null);
    };

    return (
        <section className="clay-showreel-section" id="showreel-section">
            <div className="clay-studio-backdrop" />

            <div className="clay-showreel__container">
                {/* Top Control Bar */}
                <div className="clay-scene-topbar">
                    <div className="clay-scene-badge">
                        <span className="clay-badge-pulse" />
                        <span>3D Clay Diorama Studio · Zero Agency Markup</span>
                    </div>

                    <div className="clay-view-switcher">
                        <button
                            type="button"
                            className={`clay-view-btn ${is3DMode ? 'is-active' : ''}`}
                            onClick={() => {
                                setIs3DMode(true);
                                setRot({ x: 8, y: -18 });
                            }}
                        >
                            <span>Isometric 3D</span>
                        </button>
                        <button
                            type="button"
                            className={`clay-view-btn ${!is3DMode ? 'is-active' : ''}`}
                            onClick={() => {
                                setIs3DMode(false);
                                setRot({ x: 0, y: 0 });
                            }}
                        >
                            <span>Frontal View</span>
                        </button>
                    </div>
                </div>

                {/* 3D Viewport */}
                <div
                    ref={viewportRef}
                    className="clay-3d-viewport"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                >
                    {/* The 3D Sculpted Clay Tablet */}
                    <div
                        className={`clay-tablet-monolith ${is3DMode ? 'is-isometric' : 'is-flat'}`}
                        style={{
                            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                        }}
                    >
                        {/* 3D Left Thickness Flank */}
                        <div className="clay-tablet-left-flank" />

                        {/* 3D Top Beveled Edge */}
                        <div className="clay-tablet-top-edge" />

                        {/* Monolith Body */}
                        <div className="clay-tablet-body">
                            {/* ═══════════ LEFT SIDEBAR ═══════════ */}
                            <aside className="clay-catalog-sidebar">
                                {/* Traffic Light Mac Dots with Quick Actions */}
                                <div className="clay-traffic-dots">
                                    <button
                                        type="button"
                                        className="clay-dot clay-dot--red"
                                        title="Reset all filters"
                                        onClick={resetFilters}
                                    />
                                    <button
                                        type="button"
                                        className="clay-dot clay-dot--amber"
                                        title="Toggle 3D View"
                                        onClick={() => setIs3DMode(!is3DMode)}
                                    />
                                    <button
                                        type="button"
                                        className="clay-dot clay-dot--green"
                                        title="Active status: 0% Fee"
                                        onClick={() => setSelectedPrice('under10k')}
                                    />
                                </div>

                                {/* Sidebar Filter Buttons Stack */}
                                <div className="clay-sidebar-filters-stack">
                                    {/* 1. Category Pill (Interactive Dropdown) */}
                                    <div className="clay-filter-group">
                                        <button
                                            type="button"
                                            className={`clay-filter-pill-btn ${openDropdown === 'category' ? 'is-open' : ''} ${selectedCategory !== 'All' ? 'is-filtered' : ''}`}
                                            onClick={() => setOpenDropdown(openDropdown === 'category' ? null : 'category')}
                                        >
                                            <span className="clay-pill-label">Category</span>
                                            <span className="clay-pill-active-val">
                                                {CATEGORIES.find(c => c.id === selectedCategory)?.label || 'All'}
                                            </span>
                                            <span className="clay-pill-chevron">▾</span>
                                        </button>

                                        {openDropdown === 'category' && (
                                            <div className="clay-inline-dropdown-menu">
                                                {CATEGORIES.map((cat) => (
                                                    <button
                                                        key={cat.id}
                                                        type="button"
                                                        className={`clay-inline-cat-item ${selectedCategory === cat.id ? 'is-selected' : ''}`}
                                                        onClick={() => {
                                                            setSelectedCategory(cat.id);
                                                            setOpenDropdown(null);
                                                        }}
                                                    >
                                                        <span className="clay-cat-icon">{cat.icon}</span>
                                                        <span className="clay-cat-name">{cat.label}</span>
                                                        {selectedCategory === cat.id && <span className="clay-cat-check">✓</span>}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* 2. Price Pill (Interactive Toggle) */}
                                    <div className="clay-filter-group">
                                        <button
                                            type="button"
                                            className={`clay-filter-pill-btn ${openDropdown === 'price' ? 'is-open' : ''} ${selectedPrice !== 'all' ? 'is-filtered' : ''}`}
                                            onClick={() => setOpenDropdown(openDropdown === 'price' ? null : 'price')}
                                        >
                                            <span className="clay-pill-label">Price</span>
                                            <span className="clay-pill-active-val">
                                                {PRICE_TIERS.find(p => p.id === selectedPrice)?.label || 'All'}
                                            </span>
                                            <span className="clay-pill-chevron">▾</span>
                                        </button>

                                        {openDropdown === 'price' && (
                                            <div className="clay-inline-dropdown-menu">
                                                {PRICE_TIERS.map((tier) => (
                                                    <button
                                                        key={tier.id}
                                                        type="button"
                                                        className={`clay-inline-cat-item ${selectedPrice === tier.id ? 'is-selected' : ''}`}
                                                        onClick={() => {
                                                            setSelectedPrice(tier.id);
                                                            setOpenDropdown(null);
                                                        }}
                                                    >
                                                        <span>🏷️</span>
                                                        <span className="clay-cat-name">{tier.label}</span>
                                                        {selectedPrice === tier.id && <span className="clay-cat-check">✓</span>}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* 3. Deliverables / Platform Pill */}
                                    <div className="clay-filter-group">
                                        <div className="clay-filter-pill-row is-brand-row">
                                            <span className="clay-pill-label">Deliverables</span>
                                            <span className="clay-brand-badge">{filteredItems.length} active</span>
                                        </div>
                                    </div>

                                    {/* ─── 3D FLOATING POPOUT CARD (Interactive Format Filters) ─── */}
                                    <div className="clay-floating-popout-card">
                                        {/* Format Option 1: 9:16 Vertical Reels */}
                                        <button
                                            type="button"
                                            className={`clay-popout-item ${selectedFormat === 'reels' ? 'is-active-filter' : ''}`}
                                            onClick={() => setSelectedFormat(selectedFormat === 'reels' ? 'all' : 'reels')}
                                        >
                                            <span className="clay-popout-swatch clay-swatch--peach">🎬</span>
                                            <span className="clay-popout-text">9:16 Reels</span>
                                            <span className="clay-popout-chevron">
                                                {selectedFormat === 'reels' ? '✓' : '>'}
                                            </span>
                                        </button>

                                        {/* Format Option 2: YouTube Integrations */}
                                        <button
                                            type="button"
                                            className={`clay-popout-item ${selectedFormat === 'youtube' ? 'is-active-filter' : ''}`}
                                            onClick={() => setSelectedFormat(selectedFormat === 'youtube' ? 'all' : 'youtube')}
                                        >
                                            <span className="clay-popout-swatch clay-swatch--blue">▶️</span>
                                            <span className="clay-popout-text">YouTube Videos</span>
                                            <span className="clay-popout-chevron">
                                                {selectedFormat === 'youtube' ? '✓' : '>'}
                                            </span>
                                        </button>

                                        {/* Format Option 3: High-Res Stills & Lookbooks */}
                                        <button
                                            type="button"
                                            className={`clay-popout-item ${selectedFormat === 'stills' ? 'is-active-filter' : ''}`}
                                            onClick={() => setSelectedFormat(selectedFormat === 'stills' ? 'all' : 'stills')}
                                        >
                                            <span className="clay-popout-swatch clay-swatch--white">📸</span>
                                            <span className="clay-popout-text">Stills & UGC</span>
                                            <span className="clay-popout-chevron">
                                                {selectedFormat === 'stills' ? '✓' : '>'}
                                            </span>
                                        </button>

                                        {/* Condition / City Toggle Pill */}
                                        <button
                                            type="button"
                                            className={`clay-popout-condition ${openDropdown === 'city' ? 'is-open' : ''} ${selectedCity !== 'All' ? 'is-filtered' : ''}`}
                                            onClick={() => setOpenDropdown(openDropdown === 'city' ? null : 'city')}
                                        >
                                            <span className="clay-condition-arrow">▾</span>
                                            <span className="clay-condition-text">
                                                {selectedCity === 'All' ? 'Condition: Verified' : `City: ${selectedCity}`}
                                            </span>
                                        </button>

                                        {openDropdown === 'city' && (
                                            <div className="clay-popout-city-chips">
                                                {CITIES.map((city) => (
                                                    <button
                                                        key={city}
                                                        type="button"
                                                        className={`clay-city-chip-btn ${selectedCity === city ? 'is-active' : ''}`}
                                                        onClick={() => {
                                                            setSelectedCity(city);
                                                            setOpenDropdown(null);
                                                        }}
                                                    >
                                                        {city}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* More Filters / Reset Action CTA */}
                                {isAnyFilterActive ? (
                                    <button
                                        type="button"
                                        className="clay-sidebar-cta-btn clay-reset-active-btn"
                                        onClick={resetFilters}
                                    >
                                        Reset Filters ✕
                                    </button>
                                ) : (
                                    <a
                                        href="https://wa.me/919876543210?text=Hi%20Kalakaar,%20I'm%20looking%20to%20hire%20curated%20creators%20with%20zero%20commission"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="clay-sidebar-cta-btn"
                                    >
                                        More Filters
                                    </a>
                                )}
                            </aside>

                            {/* ═══════════ MAIN CATALOG GRID AREA ═══════════ */}
                            <main className="clay-catalog-main">
                                {/* Top Recessed Search Bar */}
                                <div className="clay-top-search-capsule">
                                    <span className="clay-search-mag-icon">🔍</span>
                                    <input
                                        type="text"
                                        placeholder="Search creators, aesthetics, or styles..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="clay-search-box-input"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            className="clay-search-clear-btn"
                                            onClick={() => setSearchQuery('')}
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>

                                {/* Active Filters Status Strip */}
                                {isAnyFilterActive && (
                                    <div className="clay-active-chips-strip">
                                        <span className="clay-active-label">Filtering by:</span>
                                        {selectedCategory !== 'All' && (
                                            <span className="clay-active-tag">
                                                {CATEGORIES.find(c => c.id === selectedCategory)?.label}
                                                <button type="button" onClick={() => setSelectedCategory('All')}>✕</button>
                                            </span>
                                        )}
                                        {selectedFormat !== 'all' && (
                                            <span className="clay-active-tag">
                                                {selectedFormat.toUpperCase()}
                                                <button type="button" onClick={() => setSelectedFormat('all')}>✕</button>
                                            </span>
                                        )}
                                        {selectedPrice !== 'all' && (
                                            <span className="clay-active-tag">
                                                {PRICE_TIERS.find(p => p.id === selectedPrice)?.label}
                                                <button type="button" onClick={() => setSelectedPrice('all')}>✕</button>
                                            </span>
                                        )}
                                        {selectedCity !== 'All' && (
                                            <span className="clay-active-tag">
                                                {selectedCity}
                                                <button type="button" onClick={() => setSelectedCity('All')}>✕</button>
                                            </span>
                                        )}
                                    </div>
                                )}

                                {/* 4-Column Grid of Sunken Rounded Cubby Cells */}
                                <div className="clay-catalog-cubby-grid">
                                    {filteredItems.map((item) => {
                                        const isHovered = hoveredCell === item.id;
                                        const isPlaying = activeReel === item.id;

                                        if (item.type === 'cta') {
                                            return (
                                                <div
                                                    key={item.id}
                                                    className="clay-cubby-cell clay-cubby-cell--cta"
                                                    onMouseEnter={() => setHoveredCell(item.id)}
                                                    onMouseLeave={() => setHoveredCell(null)}
                                                >
                                                    <div className="clay-cell-interior clay-cta-interior">
                                                        <div className="clay-cta-sparkle">✦</div>
                                                        <h4 className="clay-cta-heading">Join Kalakaar</h4>
                                                        <p className="clay-cta-desc">
                                                            Zero agency cut. 100% direct deals with top brands.
                                                        </p>
                                                        <div className="clay-cta-stat">0% Commission</div>
                                                        <a
                                                            href="https://wa.me/919876543210?text=Hi%20Kalakaar,%20I%20am%20a%20creator%20and%20want%20to%20join%20the%20roster"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="clay-cta-pill-btn"
                                                        >
                                                            Apply →
                                                        </a>
                                                    </div>
                                                </div>
                                            );
                                        }

                                        return (
                                            <div
                                                key={item.id}
                                                className={`clay-cubby-cell ${isHovered ? 'is-cell-hovered' : ''}`}
                                                onMouseEnter={() => setHoveredCell(item.id)}
                                                onMouseLeave={() => setHoveredCell(null)}
                                            >
                                                <div className="clay-cell-interior">
                                                    {/* Warm Overhead Downlight */}
                                                    <div className="clay-cell-ceiling-glow" />

                                                    {/* 3D Clay Figurine / Object Display */}
                                                    <div className="clay-cell-object-stage">
                                                        {isPlaying && item.reelGif ? (
                                                            <div className="clay-cell-reel-view">
                                                                <img
                                                                    src={item.reelGif}
                                                                    alt={item.name}
                                                                    className="clay-cell-gif"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <img
                                                                src={item.clayImg}
                                                                alt={item.name}
                                                                className="clay-cell-figurine-img"
                                                                loading="lazy"
                                                            />
                                                        )}
                                                    </div>

                                                    {/* Floating Info Card (reveals on hover / clean badge) */}
                                                    <div className={`clay-cell-floating-meta ${isHovered ? 'is-visible' : ''}`}>
                                                        <div className="clay-meta-header">
                                                            <span className="clay-meta-name">{item.name}</span>
                                                            {item.type === 'creator' && <span className="clay-meta-verified">✓</span>}
                                                        </div>

                                                        <div className="clay-meta-sub">
                                                            <span>{item.niche}</span>
                                                            {item.reach && <span>⚡ {item.reach}</span>}
                                                        </div>

                                                        <div className="clay-meta-actions">
                                                            <span className="clay-meta-price">{item.price}</span>

                                                            {item.reelGif && (
                                                                <button
                                                                    type="button"
                                                                    className="clay-preview-toggle-btn"
                                                                    onClick={() => setActiveReel(isPlaying ? null : item.id)}
                                                                >
                                                                    {isPlaying ? 'Figurine' : 'Reel ▶'}
                                                                </button>
                                                            )}

                                                            <a
                                                                href={`https://wa.me/919876543210?text=Hi%20Kalakaar,%20I'm%20interested%20in%20${encodeURIComponent(item.name)}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="clay-meta-hire-btn"
                                                            >
                                                                Hire →
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}

                                    {filteredItems.length === 0 && (
                                        <div className="clay-no-results-box">
                                            <div className="clay-no-results-icon">🔍</div>
                                            <h4>No creators found</h4>
                                            <p>Try resetting your filters or selecting a different deliverable.</p>
                                            <button
                                                type="button"
                                                className="clay-no-results-reset-btn"
                                                onClick={resetFilters}
                                            >
                                                Reset Filters
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </main>
                        </div>

                        {/* Ground Contact Shadow */}
                        <div className="clay-tablet-ground-shadow" />
                    </div>
                </div>
            </div>
        </section>
    );
}
