export const CameraService = {
stream: null,

async startCamera(facingMode = 'user') {
try {
this.stopCamera();

  this.stream = await navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: facingMode
    },
    audio: false
  });

  return this.stream;
} catch (error) {
  console.error('Camera error:', error);
  throw error;
}

},

async startFrontCamera() {
return this.startCamera('user');
},

async startRearCamera() {
return this.startCamera('environment');
},

stopCamera() {
if (this.stream) {
this.stream.getTracks().forEach(track => track.stop());
this.stream = null;
}
},

getStream() {
return this.stream;
}
};