/**
 * Citation Parser Utility
 * Parses text content and converts [1], [2] style citations into clickable links
 * Similar to academic citation style
 */

export interface CitationReference {
  index: number // Citation number (1, 2, 3, ...)
  position: number // Character position in text
  citationId: string // ID of the citation to link to
}

/**
 * Extracts citation references from text
 * Finds patterns like [1], [2], [3] etc.
 * @param text - Text content to parse
 * @returns Array of citation references found
 */
export const extractCitationReferences = (
  text: string,
): CitationReference[] => {
  const references: CitationReference[] = []
  const citationPattern = /\[(\d+)\]/g
  let match

  while ((match = citationPattern.exec(text)) !== null) {
    references.push({
      index: parseInt(match[1], 10),
      position: match.index,
      citationId: `citation-${match[1]}`,
    })
  }

  return references
}

/**
 * Converts text with [1], [2] references into HTML with clickable links
 * @param text - Text with citation references
 * @param onCitationClick - Optional callback when citation is clicked
 * @returns HTML string with citation links
 */
export const convertCitationsToLinks = (
  text: string,
  onCitationClick?: (index: number) => void,
): string => {
  const citationPattern = /\[(\d+)\]/g

  return text.replace(citationPattern, (match, index) => {
    const citationNumber = parseInt(index, 10)
    const citationId = `citation-${citationNumber}`

    return `<a
      href="#${citationId}"
      class="citation-link inline-flex items-center mx-0.5 px-1.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors no-underline"
      data-citation-index="${citationNumber}"
      aria-label="Citation ${citationNumber}"
    >[${citationNumber}]</a>`
  })
}

/**
 * Scroll to citation in the panel
 * @param citationIndex - Citation number to scroll to
 */
export const scrollToCitation = (citationIndex: number): void => {
  const citationId = `citation-${citationIndex}`
  const element = document.getElementById(citationId)

  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })

    // Add temporary highlight effect
    element.classList.add('citation-highlight')
    setTimeout(() => {
      element.classList.remove('citation-highlight')
    }, 2000)
  }
}

/**
 * Validates citation indices against actual citations
 * Ensures all [1], [2], [3] references have corresponding citations
 * @param text - Text with citation references
 * @param citationCount - Number of actual citations available
 * @returns Array of invalid citation indices
 */
export const validateCitations = (
  text: string,
  citationCount: number,
): number[] => {
  const references = extractCitationReferences(text)
  const invalidIndices: number[] = []

  references.forEach((ref) => {
    if (ref.index < 1 || ref.index > citationCount) {
      invalidIndices.push(ref.index)
    }
  })

  return invalidIndices
}

/**
 * Adds citation reference to text at cursor position
 * Useful for backend when generating responses with citations
 * @param text - Original text
 * @param cursorPosition - Position to insert citation
 * @param citationIndex - Citation number to insert
 * @returns Text with citation inserted
 */
export const insertCitationReference = (
  text: string,
  cursorPosition: number,
  citationIndex: number,
): string => {
  const before = text.substring(0, cursorPosition)
  const after = text.substring(cursorPosition)
  return `${before}[${citationIndex}]${after}`
}

/**
 * Generates citation markers for a sentence
 * Intelligently adds citation at the end of sentence or clause
 * @param sentence - Sentence to add citation to
 * @param citationIndex - Citation number
 * @returns Sentence with citation marker
 */
export const addCitationToSentence = (
  sentence: string,
  citationIndex: number,
): string => {
  // Trim sentence
  const trimmed = sentence.trim()

  // Add citation before punctuation if exists
  const punctuationPattern = /([.!?;,])$/
  if (punctuationPattern.test(trimmed)) {
    return trimmed.replace(punctuationPattern, `[${citationIndex}]$1`)
  }

  // Otherwise add at the end
  return `${trimmed}[${citationIndex}]`
}
