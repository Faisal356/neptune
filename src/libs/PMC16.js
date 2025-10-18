export const audioBufferToPCM16 = (audioBuffer) => {
  const channelData = audioBuffer.getChannelData(0);
  const pcm16Data = new Int16Array(channelData.length);

  for (let i = 0; i < channelData.length; i++) {
    pcm16Data[i] = Math.max(-1, Math.min(1, channelData[i])) * 32767;
  }

  return pcm16Data;
};

export const pcm16ToAudioBuffer = async (pcm16Data, sampleRate) => {
  const context = new AudioContext();
  const buffer = context.createBuffer(1, pcm16Data.length, sampleRate);
  const channelData = buffer.getChannelData(0);

  for (let i = 0; i < pcm16Data.length; i++) {
    channelData[i] = pcm16Data[i] / 32767;
  }

  return buffer;
};
