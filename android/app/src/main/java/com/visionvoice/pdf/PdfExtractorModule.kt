package com.visionvoice.pdf

import android.net.Uri
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.tom_roush.pdfbox.pdmodel.PDDocument
import com.tom_roush.pdfbox.text.PDFTextStripper
import java.io.File
import java.net.URLDecoder

class PdfExtractorModule(
    private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "PdfExtractor"

    /**
     * Opens PDF from either:
     * 1. file:// URI
     * 2. content:// URI
     */
    private fun openDocument(uriString: String): PDDocument {

        return if (uriString.startsWith("content://")) {

            val inputStream = reactContext.contentResolver.openInputStream(
                Uri.parse(uriString)
            ) ?: throw Exception("Unable to open InputStream")

            PDDocument.load(inputStream)

        } else {

            var filePath = uriString.removePrefix("file://")

            filePath = URLDecoder.decode(filePath, "UTF-8")

            val file = File(filePath)

            if (!file.exists()) {
                throw Exception("PDF file not found:\n$filePath")
            }

            PDDocument.load(file)
        }
    }

    @ReactMethod
    fun extractPageText(
        uri: String,
        page: Int,
        promise: Promise
    ) {

        try {

            val document = openDocument(uri)

            val stripper = PDFTextStripper()

            stripper.startPage = page
            stripper.endPage = page

            val text = stripper.getText(document)

            document.close()

            promise.resolve(text)

        } catch (e: Exception) {

            promise.reject("PDF_ERROR", e)

        }
    }

    @ReactMethod
    fun extractDocumentText(
        uri: String,
        promise: Promise
    ) {

        try {

            val document = openDocument(uri)

            val stripper = PDFTextStripper()

            val pages = Arguments.createArray()

            for (page in 1..document.numberOfPages) {

                stripper.startPage = page
                stripper.endPage = page

                pages.pushString(stripper.getText(document))
            }

            document.close()

            promise.resolve(pages)

        } catch (e: Exception) {

            promise.reject("PDF_ERROR", e)

        }
    }
}