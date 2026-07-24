import { useReadingSettings } from './useReadingSettings';
import { useCallback, useEffect, useRef, useState } from 'react';

import PdfExtractor from '../native/PdfExtractor';
import Speech from '../native/Speech';

export function usePdfReader(uri: string) {
    const { settings } = useReadingSettings();
    const pdfRef = useRef<any>(null);
    const currentPageRef = useRef(1);
    const manualNavigation = useRef(false);

    const [pages, setPages] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const [currentPage, setCurrentPageState] = useState(1);

    const setCurrentPage = (page: number) => {
        currentPageRef.current = page;
        setCurrentPageState(page);
    };

    const [totalPages, setTotalPages] = useState(0);

    const [isPlaying, setIsPlaying] = useState(false);
    const [isPaused, setIsPaused] = useState(false);


    /**
     * Speak Page
     */
    const speakPage = useCallback(
        async (page: number) => {
            if (page < 1 || page > pages.length) {
                return;
            }

            const text = pages[page - 1];

            if (!text?.trim()) {
                console.log(`Page ${page} has no readable text.`);

                if (page < pages.length) {
                    const next = page + 1;

                    setCurrentPage(next);
                    pdfRef.current?.setPage(next);

                    await speakPage(next);
                } else {
                    setIsPlaying(false);
                    setIsPaused(false);
                }

                return;
            }

            try {
                console.log(`Speaking Page ${page}`);
               await Speech.stop();
console.log("Current Settings:", settings);
console.log("Speech Rate:", settings.speechRate);
await Speech.setRate(settings.speechRate);
await Speech.setPitch(settings.speechPitch);

if (settings.voiceName && settings.voiceName.length > 0) {
    await Speech.setVoice(settings.voiceName);
} else {
    await Speech.setLanguage(settings.language);
}

await Speech.speak(text);


                setIsPlaying(true);
                setIsPaused(false);
            } catch (error) {
                console.error(error);
            }
        },
        [pages,settings],
    );

    useEffect(() => {
        const initialize = async () => {
            try {
                await Speech.initialize();
                console.log('Speech Ready');
                const voices = await Speech.getVoices();
                console.log('Available Voices');
                console.log(JSON.stringify(voices, null, 2));
            } catch (e) {
                console.error(e);
            }
        };

        initialize();

        return () => {
            Speech.stop();
            Speech.destroy();
        };
    }, []);

    useEffect(() => {
        let mounted = true;

        const loadPdf = async () => {
            try {
                setLoading(true);

                const result = await PdfExtractor.extractDocumentText(uri);

                if (!mounted) {
                    return;
                }

                setPages(result);

                console.log('Loaded', result.length, 'pages');
            } catch (e) {
                console.error(e);
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        loadPdf();

        return () => {
            mounted = false;
        };
    }, [uri]);

    /**
     * Speech Settings
     */

useEffect(() => {
    const applySettings = async () => {
        try {
            await Speech.setRate(settings.speechRate);
            await Speech.setPitch(settings.speechPitch);

            if (settings.voiceName) {
                await Speech.setVoice(settings.voiceName);
            } else {
                await Speech.setLanguage(settings.language);
            }

            console.log("Applied Reading Settings", settings);

            // Restart only if currently reading
            if (isPlaying) {
                await restartCurrentPage();
            }

        } catch (e) {
            console.error(e);
        }
    };

    applySettings();
}, [settings]);

    /**
     * Speech Events
     */
    useEffect(() => {
        const startedListener = Speech.addSpeechStartedListener(() => {
            console.log('Speech Started');

            setIsPlaying(true);
            setIsPaused(false);
        });

        const finishedListener = Speech.addSpeechFinishedListener(async () => {

            if (manualNavigation.current) {
                manualNavigation.current = false;
                return;
            }
            console.log('Speech Finished');


            if (currentPageRef.current >= pages.length) {
                console.log('Finished Reading PDF');

                setIsPlaying(false);
                setIsPaused(false);

                console.log('PDF Reading Completed');

                return;
            }

        
            const nextPage = currentPageRef.current + 1;

            setCurrentPage(nextPage);

            pdfRef.current?.setPage(nextPage);

            await speakPage(nextPage);
        });

        const errorListener = Speech.addSpeechErrorListener(() => {
            console.log('Speech Error');

            setIsPlaying(false);
            setIsPaused(false);
        });

        return () => {
            startedListener.remove();
            finishedListener.remove();
            errorListener.remove();
        };
    }, [currentPage, pages, speakPage]);

   const play = useCallback(async () => {
    if (pages.length === 0) {
        return;
    }

    await speakPage(currentPage);
}, [currentPage, pages.length, speakPage]);


  const pause = useCallback(async () => {
    if (!isPlaying) {
        return;
    }

    await Speech.stop();

    setIsPlaying(false);
    setIsPaused(true);
}, [isPlaying]);

   const stop = useCallback(async () => {
    await Speech.stop();

    setCurrentPage(1);

    setIsPlaying(false);
    setIsPaused(false);
}, []);
const restartCurrentPage = useCallback(async () => {
    try {
        await Speech.stop();

        setIsPlaying(false);
        setIsPaused(false);

        await speakPage(currentPage);
    } catch (e) {
        console.error(e);
    }
}, [currentPage, speakPage]);
    const resume = useCallback(async () => {
        if (!isPaused) {
            return;
        }

        setIsPaused(false);
        setIsPlaying(true);

        await speakPage(currentPage);
    }, [currentPage, isPaused, speakPage]);

   const nextPage = useCallback(async () => {
    if (currentPage >= totalPages) {
        return;
    }

    const page = currentPage + 1;

    manualNavigation.current = true;

    await Speech.stop();

    pdfRef.current?.setPage(page);

    setCurrentPage(page);

    await speakPage(page);
}, [currentPage, totalPages, speakPage]);
    const previousPage = useCallback(async () => {
    if (currentPage <= 1) {
        return;
    }

    const page = currentPage - 1;

    manualNavigation.current = true;

    await Speech.stop();

    pdfRef.current?.setPage(page);

    setCurrentPage(page);

    await speakPage(page);
}, [currentPage, speakPage]);

    return {
        pdfRef,

        pages,
        loading,

        currentPage,
        totalPages,

        isPlaying,
        isPaused,

        setCurrentPage,
        setTotalPages,

        play,
        pause,
        resume,
        stop,

        nextPage,
        previousPage,
        restartCurrentPage,
    };
}