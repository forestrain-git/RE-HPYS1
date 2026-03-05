// Premium Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components with smooth animations
    initializeTreeMenu();
    initializeMap();
    initializeMapControls();
    initializeKeyboardShortcuts();
    initializeAnimations();
    initializeTooltips();
    initializeNotifications();
});

// Enhanced Tree Menu with Premium Animations
function initializeTreeMenu() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach((item, index) => {
        const menuContent = item.querySelector('.menu-item-content');
        const submenu = item.querySelector('.submenu');
        
        // Stagger animation for menu items
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 50);
        
        if (submenu) {
            menuContent.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const isExpanded = item.classList.contains('expanded');
                const arrow = menuContent.querySelector('.menu-arrow');
                
                // Smooth collapse all other items
                menuItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('expanded')) {
                        otherItem.classList.remove('expanded');
                        const otherArrow = otherItem.querySelector('.menu-arrow');
                        if (otherArrow) {
                            otherArrow.style.transform = 'rotate(0deg)';
                        }
                    }
                });
                
                // Toggle current item with smooth animation
                if (isExpanded) {
                    item.classList.remove('expanded');
                    arrow.style.transform = 'rotate(0deg)';
                } else {
                    item.classList.add('expanded');
                    arrow.style.transform = 'rotate(180deg)';
                }
                
                // Add ripple effect
                createRipple(menuContent, e);
            });
        } else {
            // Enhanced active state management
            menuContent.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Remove active class with animation
                menuItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const indicator = otherItem.querySelector('.menu-indicator');
                    if (indicator) {
                        indicator.classList.remove('active');
                    }
                });
                
                // Add active class with animation
                item.classList.add('active');
                const indicator = item.querySelector('.menu-indicator');
                if (indicator) {
                    setTimeout(() => indicator.classList.add('active'), 100);
                }
                
                // Add ripple effect
                createRipple(menuContent, e);
                
                // Haptic feedback simulation
                navigator.vibrate && navigator.vibrate(10);
            });
        }
    });
    
    // Enhanced submenu interactions
    const submenuItems = document.querySelectorAll('.submenu-item');
    submenuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-10px)';
        
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Update parent active state
            const parentMenuItem = this.closest('.menu-item');
            menuItems.forEach(item => {
                item.classList.remove('active');
                const indicator = item.querySelector('.menu-indicator');
                if (indicator) indicator.classList.remove('active');
            });
            
            parentMenuItem.classList.add('active');
            const indicator = parentMenuItem.querySelector('.menu-indicator');
            if (indicator) {
                setTimeout(() => indicator.classList.add('active'), 100);
            }
            
            // Create ripple effect
            createRipple(this, e);
        });
        
        // Stagger animation for submenu items
        setTimeout(() => {
            item.style.transition = 'all 0.3s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 30);
    });
}

// Premium Map Initialization
let map;
let miniMap;
let mapMarkers = [];
let currentMapStyle = 'satellite';

function initializeMap() {
    // Enhanced map configuration
    const mapConfig = {
        zoom: 12,
        center: [106.9327, 26.9344],
        mapStyle: 'amap://styles/dark',
        features: ['bg', 'road', 'building', 'point'],
        viewMode: '3D',
        pitch: 45,
        showLabel: true,
        showBuildingBlock: true
    };
    
    // Create main map with loading animation
    map = new AMap.Map('map-container', mapConfig);
    
    // Add loading indicator removal
    map.on('complete', function() {
        document.getElementById('map-container').style.opacity = '1';
    });
    
    // Enhanced layers
    const satelliteLayer = new AMap.TileLayer.Satellite({
        zIndex: 10,
        opacity: 0.9
    });
    map.add(satelliteLayer);
    
    const roadNetLayer = new AMap.TileLayer.RoadNet({
        zIndex: 11,
        opacity: 0.7
    });
    map.add(roadNetLayer);
    
    // Initialize mini map
    initializeMiniMap();
    
    // Add enhanced markers
    addDrainageMarkers();
    
    // Add premium controls
    map.addControl(new AMap.Scale({
        position: 'LB'
    }));
    
    // Add map event listeners
    map.on('mousemove', updateMapInfo);
    map.on('zoomend', updateZoomLevel);
    map.on('moveend', updateCoordinates);
}

function initializeMiniMap() {
    const miniMapConfig = {
        zoom: 10,
        center: [106.9327, 26.9344],
        mapStyle: 'amap://styles/dark',
        viewMode: '2D',
        showLabel: false
    };
    
    miniMap = new AMap.Map('mini-map-container', miniMapConfig);
    
    const miniSatelliteLayer = new AMap.TileLayer.Satellite({
        zIndex: 10,
        opacity: 0.8
    });
    miniMap.add(miniSatelliteLayer);
    
    // Enhanced sync functionality
    map.on('moveend', function() {
        const center = map.getCenter();
        miniMap.setCenter(center);
        updateMiniMapViewport();
    });
    
    map.on('zoomend', function() {
        const zoom = map.getZoom();
        miniMap.setZoom(Math.max(zoom - 2, 8));
        updateMiniMapViewport();
    });
    
    // Add viewport rectangle
    updateMiniMapViewport();
}

function updateMiniMapViewport() {
    // Remove existing viewport rectangle
    miniMap.remove(miniMap.viewportRect);
    
    // Create new viewport rectangle
    const bounds = map.getBounds();
    const viewportRect = new AMap.Rectangle({
        bounds: bounds,
        strokeColor: '#3b82f6',
        strokeWeight: 2,
        strokeOpacity: 0.8,
        fillColor: '#3b82f6',
        fillOpacity: 0.1
    });
    
    miniMap.add(viewportRect);
    miniMap.viewportRect = viewportRect;
}

// Enhanced Markers with Premium Design
function addDrainageMarkers() {
    const drainageFacilities = [
        { name: '泵站1', position: [106.9327, 26.9344], type: 'pump', status: 'normal', flow: 125.6 },
        { name: '监测点1', position: [106.9427, 26.9444], type: 'monitor', status: 'warning', level: 2.3 },
        { name: '检查井1', position: [106.9227, 26.9244], type: 'well', status: 'normal', depth: 3.2 },
        { name: '泵站2', position: [106.9527, 26.9544], type: 'pump', status: 'alert', flow: 89.3 },
        { name: '监测点2', position: [106.9127, 26.9144], type: 'monitor', status: 'normal', level: 1.8 }
    ];
    
    drainageFacilities.forEach((facility, index) => {
        setTimeout(() => {
            const marker = createEnhancedMarker(facility);
            map.add(marker);
            mapMarkers.push(marker);
        }, index * 200);
    });
}

function createEnhancedMarker(facility) {
    const iconUrl = getEnhancedIconUrl(facility.type, facility.status);
    
    const marker = new AMap.Marker({
        position: facility.position,
        title: facility.name,
        icon: new AMap.Icon({
            size: new AMap.Size(32, 32),
            image: iconUrl,
            imageSize: new AMap.Size(32, 32)
        }),
        anchor: 'bottom-center',
        animation: 'AMAP_ANIMATION_DROP'
    });
    
    // Enhanced info window
    const infoWindow = new AMap.InfoWindow({
        content: createInfoWindowContent(facility),
        offset: new AMap.Pixel(0, -40),
        anchor: 'bottom-center'
    });
    
    marker.on('click', function() {
        infoWindow.open(map, marker.getPosition());
        
        // Add pulse animation to marker
        const icon = marker.getIcon();
        const originalSize = icon.getSize();
        icon.setSize(new AMap.Size(40, 40));
        setTimeout(() => icon.setSize(originalSize), 300);
    });
    
    return marker;
}

function createInfoWindowContent(facility) {
    const statusColor = {
        normal: '#10b981',
        warning: '#f59e0b',
        alert: '#ef4444'
    };
    
    return `
        <div style="padding: 16px; min-width: 200px; font-family: 'Inter', sans-serif;">
            <div style="display: flex; align-items: center; margin-bottom: 12px;">
                <div style="width: 8px; height: 8px; border-radius: 50%; background: ${statusColor[facility.status]}; margin-right: 8px;"></div>
                <h4 style="margin: 0; font-size: 16px; font-weight: 600; color: #1f2937;">${facility.name}</h4>
            </div>
            <div style="display: grid; gap: 8px;">
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #6b7280; font-size: 14px;">类型</span>
                    <span style="color: #1f2937; font-weight: 500; font-size: 14px;">${getFacilityTypeName(facility.type)}</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #6b7280; font-size: 14px;">状态</span>
                    <span style="color: ${statusColor[facility.status]}; font-weight: 600; font-size: 14px;">${getStatusText(facility.status)}</span>
                </div>
                ${facility.flow ? `
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #6b7280; font-size: 14px;">流量</span>
                    <span style="color: #1f2937; font-weight: 500; font-size: 14px;">${facility.flow} m³/h</span>
                </div>` : ''}
                ${facility.level ? `
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #6b7280; font-size: 14px;">水位</span>
                    <span style="color: #1f2937; font-weight: 500; font-size: 14px;">${facility.level} m</span>
                </div>` : ''}
                ${facility.depth ? `
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #6b7280; font-size: 14px;">深度</span>
                    <span style="color: #1f2937; font-weight: 500; font-size: 14px;">${facility.depth} m</span>
                </div>` : ''}
            </div>
            <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #e5e7eb;">
                <div style="display: flex; justify-content: space-between; font-size: 12px; color: #9ca3af;">
                    <span>更新时间</span>
                    <span>${new Date().toLocaleTimeString()}</span>
                </div>
            </div>
        </div>
    `;
}

function getEnhancedIconUrl(type, status) {
    const statusColors = {
        normal: '#10b981',
        warning: '#f59e0b',
        alert: '#ef4444'
    };
    
    const color = statusColors[status] || statusColors.normal;
    
    const icons = {
        pump: `data:image/svg+xml;base64,${btoa(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="14" fill="${color}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="16" cy="16" r="10" fill="${color}" opacity="0.3"/>
                <text x="16" y="20" text-anchor="middle" fill="white" font-size="14" font-weight="bold">泵</text>
            </svg>
        `)}`,
        monitor: `data:image/svg+xml;base64,${btoa(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                <rect x="4" y="4" width="24" height="24" rx="4" fill="${color}" stroke="#ffffff" stroke-width="2"/>
                <rect x="8" y="8" width="16" height="16" rx="2" fill="${color}" opacity="0.3"/>
                <text x="16" y="20" text-anchor="middle" fill="white" font-size="14" font-weight="bold">监</text>
            </svg>
        `)}`,
        well: `data:image/svg+xml;base64,${btoa(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="14" fill="${color}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="16" cy="16" r="8" fill="${color}" opacity="0.3"/>
                <text x="16" y="20" text-anchor="middle" fill="white" font-size="14" font-weight="bold">井</text>
            </svg>
        `)}`
    };
    
    return icons[type] || icons.monitor;
}

// Enhanced Map Controls
function initializeMapControls() {
    // Zoom controls with smooth transitions
    const zoomInBtn = document.querySelector('.zoom-in');
    const zoomOutBtn = document.querySelector('.zoom-out');
    
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', function() {
            smoothZoom(1);
            createRipple(this, event);
        });
    }
    
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', function() {
            smoothZoom(-1);
            createRipple(this, event);
        });
    }
    
    // Layer control with enhanced functionality
    const layersBtn = document.querySelector('.layers');
    if (layersBtn) {
        layersBtn.addEventListener('click', function() {
            toggleMapLayers();
            createRipple(this, event);
        });
    }
    
    // Fullscreen control
    const fullscreenBtn = document.querySelector('.fullscreen');
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', function() {
            toggleFullscreen();
            createRipple(this, event);
        });
    }
    
    // Location control
    const locationBtn = document.querySelector('.location');
    if (locationBtn) {
        locationBtn.addEventListener('click', function() {
            getUserLocation();
            createRipple(this, event);
        });
    }
    
    // Measure control
    const measureBtn = document.querySelector('.measure');
    if (measureBtn) {
        measureBtn.addEventListener('click', function() {
            toggleMeasureMode();
            createRipple(this, event);
        });
    }
    
    // Mini map controls
    const miniMapExpand = document.querySelector('.mini-map-btn.expand');
    const miniMapClose = document.querySelector('.mini-map-btn.close');
    
    if (miniMapExpand) {
        miniMapExpand.addEventListener('click', expandMiniMap);
    }
    
    if (miniMapClose) {
        miniMapClose.addEventListener('click', closeMiniMap);
    }
    
    // Info panel toggle
    const infoPanelToggle = document.querySelector('.info-panel-toggle');
    if (infoPanelToggle) {
        infoPanelToggle.addEventListener('click', toggleInfoPanel);
    }
}

function smoothZoom(delta) {
    const currentZoom = map.getZoom();
    const newZoom = Math.max(3, Math.min(18, currentZoom + delta));
    
    // Smooth zoom animation
    const steps = 10;
    const stepDelay = 30;
    const zoomStep = (newZoom - currentZoom) / steps;
    
    let currentStep = 0;
    const zoomInterval = setInterval(() => {
        currentStep++;
        map.setZoom(currentZoom + (zoomStep * currentStep));
        
        if (currentStep >= steps) {
            clearInterval(zoomInterval);
        }
    }, stepDelay);
}

function toggleMapLayers() {
    const layers = map.getLayers();
    const hasSatellite = Array.from(layers).some(layer => layer instanceof AMap.TileLayer.Satellite);
    
    if (hasSatellite) {
        // Switch to standard map
        layers.forEach(layer => {
            if (layer instanceof AMap.TileLayer.Satellite || layer instanceof AMap.TileLayer.RoadNet) {
                map.remove(layer);
            }
        });
        currentMapStyle = 'standard';
    } else {
        // Switch to satellite
        const satelliteLayer = new AMap.TileLayer.Satellite({
            zIndex: 10,
            opacity: 0.9
        });
        map.add(satelliteLayer);
        
        const roadNetLayer = new AMap.TileLayer.RoadNet({
            zIndex: 11,
            opacity: 0.7
        });
        map.add(roadNetLayer);
        currentMapStyle = 'satellite';
    }
    
    // Update map info
    updateMapInfo();
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coords = [position.coords.longitude, position.coords.latitude];
                map.setCenter(coords);
                map.setZoom(15);
                
                // Add location marker
                const locationMarker = new AMap.Marker({
                    position: coords,
                    icon: new AMap.Icon({
                        size: new AMap.Size(20, 20),
                        image: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iOCIgZmlsbD0iIzNiODJmNiIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSIxMCIgY3k9IjEwIiByPSIzIiBmaWxsPSIjZmZmZmZmIi8+PC9zdmc+',
                        imageSize: new AMap.Size(20, 20)
                    }),
                    animation: 'AMAP_ANIMATION_BOUNCE'
                });
                map.add(locationMarker);
                
                showNotification('定位成功', '已获取您的当前位置', 'success');
            },
            (error) => {
                showNotification('定位失败', '无法获取您的位置信息', 'error');
            }
        );
    }
}

function toggleMeasureMode() {
    // Implement distance measurement mode
    showNotification('测量模式', '点击地图开始测量距离', 'info');
}

function expandMiniMap() {
    const miniMap = document.querySelector('.mini-map');
    miniMap.style.width = '400px';
    miniMap.style.height = '300px';
    miniMap.style.transition = 'all 0.3s ease';
    
    // Recenter mini map
    setTimeout(() => {
        miniMap.setCenter(map.getCenter());
        miniMap.setZoom(map.getZoom() - 2);
    }, 300);
}

function closeMiniMap() {
    const miniMap = document.querySelector('.mini-map');
    miniMap.style.width = '240px';
    miniMap.style.height = '180px';
}

function toggleInfoPanel() {
    const panel = document.querySelector('.map-info-panel');
    const content = panel.querySelector('.info-panel-content');
    const toggle = panel.querySelector('.info-panel-toggle');
    
    if (content.style.display === 'none') {
        content.style.display = 'block';
        toggle.textContent = '−';
    } else {
        content.style.display = 'none';
        toggle.textContent = '+';
    }
}

// Enhanced Search Functionality
function initializeKeyboardShortcuts() {
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-icon');
    
    // Global search shortcut (Ctrl+K)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });
    
    // Search functionality
    if (searchBtn) {
        searchBtn.parentElement.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Enhanced search suggestions
        searchInput.addEventListener('input', function(e) {
            if (e.target.value.length > 2) {
                showSearchSuggestions(e.target.value);
            }
        });
    }
}

function performSearch() {
    const searchInput = document.querySelector('.search-box input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        // Show loading state
        showNotification('搜索中', `正在搜索 "${searchTerm}"...`, 'info');
        
        // Use Amap geocoding service
        AMap.plugin('AMap.Geocoder', function() {
            const geocoder = new AMap.Geocoder({
                city: '全国'
            });
            
            geocoder.getLocation(searchTerm, function(status, result) {
                if (status === 'complete' && result.geocodes.length > 0) {
                    const location = result.geocodes[0].location;
                    
                    // Smooth fly to location
                    map.setCenter(location);
                    map.setZoom(15);
                    
                    // Add search marker
                    const searchMarker = new AMap.Marker({
                        position: location,
                        title: searchTerm,
                        icon: new AMap.Icon({
                            size: new AMap.Size(30, 30),
                            image: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMCAzMCI+PGNpcmNsZSBjeD0iMTUiIGN5PSIxNSIgcj0iMTMiIGZpbGw9IiNlZjQ0NDQiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+PGNpcmNsZSBjeD0iMTUiIGN5PSIxNSIgcj0iNSIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg==',
                            imageSize: new AMap.Size(30, 30)
                        }),
                        animation: 'AMAP_ANIMATION_DROP'
                    });
                    map.add(searchMarker);
                    mapMarkers.push(searchMarker);
                    
                    showNotification('搜索成功', `已定位到 "${searchTerm}"`, 'success');
                } else {
                    showNotification('搜索失败', `未找到 "${searchTerm}" 相关位置`, 'error');
                }
            });
        });
    }
}

function showSearchSuggestions(query) {
    // Implement search suggestions
    // This would typically fetch from a backend API
}

// Premium UI Effects
function createRipple(element, event) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

function initializeAnimations() {
    // Add ripple animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .ripple {
            animation: ripple 0.6s ease-out;
        }
    `;
    document.head.appendChild(style);
    
    // Animate elements on load
    const elements = document.querySelectorAll('.menu-item, .control-btn, .mini-map, .map-info-panel');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.5s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function initializeTooltips() {
    // Enhanced tooltip functionality
    const tooltipElements = document.querySelectorAll('[title]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'enhanced-tooltip';
            tooltip.textContent = this.getAttribute('title');
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.9);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                font-weight: 500;
                z-index: 10000;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
                white-space: nowrap;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
            
            setTimeout(() => tooltip.style.opacity = '1', 10);
            
            this.tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltip) {
                this.tooltip.style.opacity = '0';
                setTimeout(() => this.tooltip.remove(), 300);
            }
        });
    });
}

function initializeNotifications() {
    // Create notification container
    const notificationContainer = document.createElement('div');
    notificationContainer.id = 'notification-container';
    notificationContainer.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
    `;
    document.body.appendChild(notificationContainer);
}

function showNotification(title, message, type = 'info') {
    const container = document.getElementById('notification-container');
    const notification = document.createElement('div');
    
    const colors = {
        success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    };
    
    notification.style.cssText = `
        background: ${colors[type]};
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        min-width: 300px;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        position: relative;
        overflow: hidden;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <div style="flex: 1;">
                <div style="font-weight: 600; margin-bottom: 4px;">${title}</div>
                <div style="font-size: 14px; opacity: 0.9;">${message}</div>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                opacity: 0.7;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 4px;
                transition: all 0.3s ease;
            " onmouseover="this.style.opacity='1'; this.style.background='rgba(255,255,255,0.1)'" 
               onmouseout="this.style.opacity='0.7'; this.style.background='none'">×</button>
        </div>
    `;
    
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.style.transform = 'translateX(0)', 10);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Map Info Updates
function updateMapInfo() {
    const mapModeElement = document.querySelector('.info-item:last-child .info-value');
    if (mapModeElement) {
        mapModeElement.textContent = currentMapStyle === 'satellite' ? '卫星影像' : '标准地图';
    }
}

function updateCoordinates() {
    const center = map.getCenter();
    const coordsElement = document.getElementById('coordinates');
    if (coordsElement) {
        coordsElement.textContent = `${center.lng.toFixed(4)}, ${center.lat.toFixed(4)}`;
    }
}

function updateZoomLevel() {
    const zoomElement = document.getElementById('zoom-level');
    if (zoomElement) {
        zoomElement.textContent = map.getZoom();
    }
}

function updateMapInfo(e) {
    if (e) {
        const lng = e.lnglat.getLng().toFixed(4);
        const lat = e.lnglat.getLat().toFixed(4);
        // Update cursor coordinates if needed
    }
}

// Utility Functions
function getFacilityTypeName(type) {
    const types = {
        pump: '泵站',
        monitor: '监测点',
        well: '检查井'
    };
    return types[type] || '未知';
}

function getStatusText(status) {
    const statuses = {
        normal: '正常运行',
        warning: '预警',
        alert: '告警'
    };
    return statuses[status] || '未知';
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Add initial loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
