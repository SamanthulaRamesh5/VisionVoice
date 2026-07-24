package com.visionvoice.speech

import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.util.Log
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.WritableArray
import java.util.Locale

class SpeechModule(
    reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext), TextToSpeech.OnInitListener {

    companion object {
        private const val TAG = "VisionVoice"
    }

    private var tts: TextToSpeech? = null
    private var isReady = false
    private var initPromise: Promise? = null
    private var speakPromise: Promise? = null

    override fun getName(): String = "Speech"

    private fun sendEvent(eventName: String, value: String) {
        reactApplicationContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(eventName, value)
    }

    @ReactMethod
    fun initialize(promise: Promise) {

        if (isReady) {
            promise.resolve(true)
            return
        }

        initPromise = promise

        if (tts == null) {
            Log.d(TAG, "Initializing TextToSpeech...")
            tts = TextToSpeech(reactApplicationContext, this)
        }
    }

    override fun onInit(status: Int) {

        if (status != TextToSpeech.SUCCESS) {
            initPromise?.reject(
                "INIT_FAILED",
                "TextToSpeech initialization failed"
            )
            initPromise = null
            return
        }

        val languageResult = tts?.setLanguage(Locale.US)

        if (
            languageResult == TextToSpeech.LANG_MISSING_DATA ||
            languageResult == TextToSpeech.LANG_NOT_SUPPORTED
        ) {

            initPromise?.reject(
                "LANGUAGE_ERROR",
                "Language not supported"
            )

            initPromise = null
            return
        }

        isReady = true

       tts?.setSpeechRate(1.0f)
       tts?.setPitch(1.0f)
        tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {

            override fun onStart(utteranceId: String?) {

                Log.d(TAG, "Speech Started")

                speakPromise?.resolve(true)
                speakPromise = null

                sendEvent(
                    "SpeechStarted",
                    utteranceId ?: ""
                )
            }

            override fun onDone(utteranceId: String?) {

                Log.d(TAG, "Speech Finished")

                sendEvent(
                    "SpeechFinished",
                    utteranceId ?: ""
                )
            }

            @Deprecated("Deprecated in Java")
            override fun onError(utteranceId: String?) {

                Log.e(TAG, "Speech Error")

                speakPromise?.reject(
                    "SPEAK_ERROR",
                    "Speech failed."
                )

                speakPromise = null

                sendEvent(
                    "SpeechError",
                    utteranceId ?: ""
                )
            }

            override fun onError(
                utteranceId: String?,
                errorCode: Int
            ) {

                Log.e(TAG, "Speech Error Code = $errorCode")

                speakPromise?.reject(
                    "SPEAK_ERROR",
                    "Speech failed. Error code: $errorCode"
                )

                speakPromise = null

                sendEvent(
                    "SpeechError",
                    errorCode.toString()
                )
            }
        })

        initPromise?.resolve(true)
        initPromise = null
    }

    @ReactMethod
    fun speak(
        text: String,
        promise: Promise
    ) {

        if (!isReady || tts == null) {
            promise.reject(
                "NOT_READY",
                "TextToSpeech not initialized"
            )
            return
        }

        speakPromise = promise

        val params = Bundle()
        params.putString(
            TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID,
            "VisionVoiceUtterance"
        )
Log.d(TAG, "====== SPEAK ======")
Log.d(TAG, "Voice  : ${tts?.voice?.name}")
Log.d(TAG, "Locale : ${tts?.voice?.locale}")
        tts?.speak(
            text,
            TextToSpeech.QUEUE_FLUSH,
            params,
            "VisionVoiceUtterance"
        )
    }

    @ReactMethod
    fun stop(promise: Promise) {
        tts?.stop()
        promise.resolve(true)
    }

 

@ReactMethod
fun setRate(rate: Double, promise: Promise) {
    Log.d(TAG, "setRate called with: $rate")

    try {
        if (tts == null) {
            promise.reject("NO_TTS", "TTS is null")
            return
        }

        val result = tts!!.setSpeechRate(rate.toFloat())

        Log.d(TAG, "setSpeechRate result: $result")

        promise.resolve(true)
    } catch (e: Exception) {
        Log.e(TAG, "setRate Exception", e)
        promise.reject("SET_RATE_ERROR", e)
    }
}

@ReactMethod
fun setPitch(pitch: Double, promise: Promise) {
    try {
        tts?.setPitch(pitch.toFloat())

        promise.resolve(true)
    } catch (e: Exception) {
        promise.reject("SET_PITCH_ERROR", e)
    }
}
 @ReactMethod
fun setLanguage(language: String, promise: Promise) {

    if (tts == null || !isReady) {
        promise.reject("NOT_READY", "TTS not initialized")
        return
    }

    try {
        val locale = Locale.forLanguageTag(language)

        Log.d(TAG, "====================================")
        Log.d(TAG, "Requested Language : $language")
        Log.d(TAG, "Locale             : $locale")

        val result = tts!!.setLanguage(locale)

        Log.d(TAG, "setLanguage Result : $result")

        val currentVoice = tts!!.voice

        Log.d(TAG, "Current Voice      : ${currentVoice?.name}")
        Log.d(TAG, "Current Locale     : ${currentVoice?.locale}")
        Log.d(TAG, "====================================")

        when (result) {
            TextToSpeech.LANG_AVAILABLE,
            TextToSpeech.LANG_COUNTRY_AVAILABLE,
            TextToSpeech.LANG_COUNTRY_VAR_AVAILABLE -> {
                promise.resolve(true)
            }

            TextToSpeech.LANG_MISSING_DATA -> {
                promise.reject(
                    "LANG_MISSING_DATA",
                    "Language data missing"
                )
            }

            TextToSpeech.LANG_NOT_SUPPORTED -> {
                promise.reject(
                    "LANG_NOT_SUPPORTED",
                    "Language not supported"
                )
            }

            else -> {
                promise.reject(
                    "LANGUAGE_ERROR",
                    "Unknown language error"
                )
            }
        }

    } catch (e: Exception) {
        promise.reject("LANGUAGE_EXCEPTION", e)
    }
}
@ReactMethod
fun addListener(eventName: String) {
    Log.d(TAG, "addListener: $eventName")
}

@ReactMethod
fun removeListeners(count: Int) {
    Log.d(TAG, "removeListeners: $count")
}
@ReactMethod
fun getVoices(promise: Promise) {

    if (tts == null || !isReady) {
        promise.reject("NOT_READY", "TTS not initialized")
        return
    }

    val voices = Arguments.createArray()

    tts!!.voices?.forEach { voice ->
        val item = Arguments.createMap()

        item.putString("name", voice.name)
        item.putString("locale", voice.locale.toLanguageTag())
        item.putBoolean("network", voice.isNetworkConnectionRequired)
        item.putInt("quality", voice.quality)

        voices.pushMap(item)
    }

    promise.resolve(voices)
}
@ReactMethod
fun setVoice(voiceName: String, promise: Promise) {

    if (tts == null || !isReady) {
        promise.reject("NOT_READY", "TTS not initialized")
        return
    }

    val selectedVoice = tts?.voices?.firstOrNull { voice ->
        voice.name == voiceName
    }

    if (selectedVoice == null) {
        promise.reject(
            "VOICE_NOT_FOUND",
            "Voice not found: $voiceName"
        )
        return
    }

    val result = tts?.setVoice(selectedVoice)

    if (result == TextToSpeech.SUCCESS) {
        Log.d(TAG, "Voice changed to ${selectedVoice.name}")
        promise.resolve(true)
    } else {
        promise.reject(
            "VOICE_ERROR",
            "Unable to set voice"
        )
    }
}

    @ReactMethod
    fun destroy() {

        Log.d(TAG, "Destroying TTS")

        tts?.stop()
        tts?.shutdown()

        tts = null
        isReady = false
        initPromise = null
        speakPromise = null
    }
}
