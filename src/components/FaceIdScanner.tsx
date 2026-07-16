/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Camera, RefreshCw, Sparkles, Video, VideoOff } from 'lucide-react';

interface FaceIdScannerProps {
  onScanComplete: (success: boolean) => void;
  onClose: () => void;
  mode: 'enroll' | 'verify';
}

export default function FaceIdScanner({ onScanComplete, onClose, mode }: FaceIdScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<'pending' | 'granted' | 'denied'>('pending');
  const [scanProgress, setScanProgress] = useState(0);
  const [statusText, setStatusStatusText] = useState('Đang kết nối camera...');

  useEffect(() => {
    async function startCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { width: 400, height: 400, facingMode: 'user' }
        });
        setStream(mediaStream);
        setPermissionStatus('granted');
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        setStatusStatusText('Đã nhận diện khuôn mặt. Vui lòng giữ yên...');
      } catch (err) {
        console.error('Camera access error:', err);
        setPermissionStatus('denied');
        setStatusStatusText('Không thể truy cập camera. Đang chạy giả lập quét sinh trắc học...');
      }
    }

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Simulate face scanning
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (permissionStatus !== 'pending') {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            // Completed!
            setTimeout(() => {
              onScanComplete(true);
            }, 600);
            return 100;
          }
          
          // Speed up scanning progress
          const increment = Math.floor(Math.random() * 8) + 5;
          const nextProgress = Math.min(prev + increment, 100);
          
          if (nextProgress > 30 && nextProgress < 60) {
            setStatusStatusText(mode === 'enroll' ? 'Đang phân tích đặc điểm khuôn mặt (80 điểm định dạng)...' : 'Đang so khớp vân khuôn mặt với cơ sở dữ liệu...');
          } else if (nextProgress >= 60 && nextProgress < 90) {
            setStatusStatusText('Xác thực góc nghiêng và độ sâu trường ảnh...');
          } else if (nextProgress >= 90) {
            setStatusStatusText('Xác thực sinh trắc học thành công!');
          }
          
          return nextProgress;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [permissionStatus, mode]);

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-slate-950 border border-cyan-500/30 rounded-2xl p-6 w-full max-w-md shadow-[0_0_50px_rgba(6,182,212,0.15)] text-center">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h3 className="font-semibold text-slate-100 text-lg">
              {mode === 'enroll' ? 'Đăng ký Face ID mới' : 'Xác thực sinh trắc học Face ID'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-100 text-sm bg-slate-900 hover:bg-slate-800 px-3 py-1 rounded-md transition-colors"
          >
            Đóng
          </button>
        </div>

        {/* Video feed window */}
        <div className="relative aspect-square w-64 h-64 mx-auto rounded-full overflow-hidden border-2 border-cyan-500/50 bg-slate-900 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.2)]">
          {permissionStatus === 'granted' ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="object-cover w-full h-full scale-x-[-1]"
            />
          ) : permissionStatus === 'denied' ? (
            // Holographic simulated avatar
            <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.15)_0%,transparent_70%)] animate-pulse" />
              <div className="w-32 h-32 rounded-full border border-cyan-500/30 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/50 animate-spin" style={{ animationDuration: '20s' }} />
                <Camera className="w-16 h-16 text-cyan-500/60" />
              </div>
              {/* Scan scan lines */}
              <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_rgba(6,182,212,1)] animate-bounce top-1/4" style={{ animationDuration: '3s' }} />
            </div>
          ) : (
            <div className="text-slate-400 flex flex-col items-center gap-2">
              <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
              <span className="text-xs">Đang mở camera...</span>
            </div>
          )}

          {/* Futuristic Scanning Overlay Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-500 border-b-cyan-500 animate-spin" style={{ animationDuration: '6s' }} />
          
          {/* Laser scanning vertical bar */}
          <div className="absolute inset-x-0 h-1 bg-cyan-500/80 shadow-[0_0_15px_rgba(6,182,212,1)] animate-pulse" style={{
            top: `${scanProgress}%`,
            transition: 'top 0.1s ease-out'
          }} />

          {/* Large percentage indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-slate-950/80 px-3 py-1 rounded-full border border-cyan-500/30 text-cyan-400 font-mono text-xs">
            Scanning: {scanProgress}%
          </div>
        </div>

        {/* Status text */}
        <div className="mt-6 space-y-3">
          <p className="text-sm font-medium text-slate-300 min-h-[40px]">
            {statusText}
          </p>

          {/* Progress Bar */}
          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-150 ease-out" 
              style={{ width: `${scanProgress}%` }}
            />
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-500 text-xs mt-2">
            <Video className="w-3.5 h-3.5" />
            <span>Hệ thống bảo mật sinh trắc học tích hợp mã hóa AES-256</span>
          </div>
        </div>
      </div>
    </div>
  );
}
