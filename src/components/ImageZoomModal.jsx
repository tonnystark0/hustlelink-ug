import React, { useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight, ShoppingBag, Check } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export default function ImageZoomModal({ isOpen, onClose, product, currency = 'UGX', onAddToCart }) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes ? product.sizes[0] : '');
  const [addedAnimation, setAddedAnimation] = useState(false);

  if (!isOpen || !product) return null;

  const images = product.zoomImages && product.zoomImages.length > 0 
    ? product.zoomImages 
    : [product.image];

  const currentImage = images[activeImageIndex] || product.image;

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.4, 2.5));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.4, 1));
  const handleResetZoom = () => setZoomLevel(1);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-150 overflow-hidden">
      
      {/* Container */}
      <div className="relative w-full max-w-4xl max-h-[95vh] bg-[#161B22] border border-[#30363D] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        
        {/* Top Floating Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 p-2 rounded-full bg-black/70 text-white hover:bg-black transition-colors"
          title="Close Zoom"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image Zoom Canvas */}
        <div className="relative flex-1 bg-[#0D1117] min-h-[300px] md:min-h-[480px] flex items-center justify-center overflow-hidden group">
          
          <div 
            className="w-full h-full flex items-center justify-center transition-transform duration-200 cursor-zoom-in"
            style={{ transform: `scale(${zoomLevel})` }}
            onClick={zoomLevel === 1 ? handleZoomIn : handleResetZoom}
          >
            {currentImage ? (
              <img
                src={currentImage}
                alt={product.title}
                className="max-w-full max-h-[60vh] md:max-h-[80vh] object-contain select-none"
              />
            ) : (
              <div className="text-slate-600 text-xs">No image available</div>
            )}
          </div>

          {/* Zoom Controls Overlay */}
          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1 bg-black/75 backdrop-blur-md p-1.5 rounded-lg border border-[#30363D]">
            <button
              onClick={handleZoomIn}
              className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-[#21262D]"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomOut}
              className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-[#21262D]"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            {zoomLevel > 1 && (
              <button
                onClick={handleResetZoom}
                className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-[#21262D] text-[10px] font-mono"
                title="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <span className="text-[10px] text-slate-400 font-mono px-1">
              {Math.round(zoomLevel * 100)}%
            </span>
          </div>

          {/* Multiple Image Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={() => setActiveImageIndex(prev => (prev === 0 ? images.length - 1 : prev - 1))}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1))}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Right: Product Details & Fast Buy */}
        <div className="w-full md:w-80 bg-[#161B22] p-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#30363D] overflow-y-auto max-h-[50vh] md:max-h-[85vh]">
          <div className="space-y-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400">
                {product.category}
              </span>
              <h2 className="text-sm sm:text-base font-bold text-white mt-0.5 leading-snug">
                {product.title}
              </h2>
              
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-base font-bold text-white font-mono">
                  {formatCurrency(product.price, currency)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-500 line-through font-mono">
                    {formatCurrency(product.originalPrice, currency)}
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">Product Views:</label>
                <div className="flex gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-12 h-12 rounded-md overflow-hidden border-2 transition-all ${
                        activeImageIndex === idx ? 'border-emerald-500 ring-1 ring-emerald-500' : 'border-[#30363D]'
                      }`}
                    >
                      <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size / Variant Picker */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">Select Option / Size:</label>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold border transition-all ${
                        selectedSize === size
                          ? 'bg-slate-200 text-slate-900 border-white'
                          : 'bg-[#0D1117] text-slate-300 border-[#30363D] hover:border-slate-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            {product.description && (
              <div className="pt-2 border-t border-[#21262D]">
                <p className="text-xs text-slate-300 leading-relaxed bg-[#0D1117] p-2.5 rounded-lg border border-[#30363D]">
                  {product.description}
                </p>
              </div>
            )}
          </div>

          {/* Action */}
          <div className="pt-4 border-t border-[#21262D] mt-3">
            <button
              onClick={handleAdd}
              className={`w-full py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md ${
                addedAnimation 
                  ? 'bg-emerald-700 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {addedAnimation ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
              <span>{addedAnimation ? 'Added to Bag!' : `Add to Bag (${formatCurrency(product.price, currency)})`}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
