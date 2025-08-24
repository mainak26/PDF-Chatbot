
import { useState, useCallback } from 'react';

// pdfjs is loaded from CDN in index.html
declare const pdfjsLib: any;

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs`;

export const usePdfParser = () => {
    const [isParsing, setIsParsing] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const parsePdf = useCallback(async (file: File): Promise<string | null> => {
        setIsParsing(true);
        setError(null);

        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
            const numPages = pdf.numPages;
            let fullText = '';

            for (let i = 1; i <= numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map((item: any) => item.str).join(' ');
                fullText += pageText + '\n';
            }
            
            setIsParsing(false);
            return fullText;
        } catch (e) {
            console.error("Failed to parse PDF:", e);
            const errorMessage = e instanceof Error ? e.message : 'Unknown PDF parsing error.';
            setError(`Failed to read PDF: ${errorMessage}`);
            setIsParsing(false);
            return null;
        }
    }, []);

    return { parsePdf, isParsing, error };
};
