import React, { useState, useRef, useEffect, useMemo } from 'react'
import { FaTimes, FaSearch } from 'react-icons/fa'

import { allTags, categoryLabels } from '@/feature/explore/constants/tags'
import type { Tag } from '@/feature/explore/types'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  selectedTags: Tag[]
  searchQuery: string
  onApply: (tags: Tag[], query: string) => void
}

const SearchModalComponent: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  selectedTags: initialTags,
  searchQuery: initialQuery,
  onApply,
}) => {
  const [inputValue, setInputValue] = useState<string>(initialQuery)
  const [selectedTags, setSelectedTags] = useState<Tag[]>(initialTags)
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false)
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1)

  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  // 모달 열릴 때 초기화
  useEffect(() => {
    if (isOpen) {
      setInputValue(initialQuery)
      setSelectedTags(initialTags)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen, initialTags, initialQuery])

  // ESC 키로 모달 닫기
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // 모달 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  const selectedTagIds = useMemo(
    () => new Set(selectedTags.map((tag) => tag.id)),
    [selectedTags],
  )

  const filteredTags = useMemo(() => {
    const query = inputValue.toLowerCase().trim()
    if (!query) return []

    return allTags.filter(
      (tag) =>
        tag.name.toLowerCase().includes(query) && !selectedTagIds.has(tag.id),
    )
  }, [inputValue, selectedTagIds])

  const groupedTags = useMemo(() => {
    const groups: Record<Tag['category'], Tag[]> = {
      domain: [],
      tech: [],
      feature: [],
    }

    filteredTags.forEach((tag) => {
      groups[tag.category].push(tag)
    })

    return groups
  }, [filteredTags])

  useEffect(() => {
    setIsDropdownOpen(filteredTags.length > 0 && inputValue.trim() !== '')
  }, [filteredTags.length, inputValue])

  useEffect(() => {
    setHighlightedIndex(-1)
  }, [filteredTags])

  const handleTagSelect = (tag: Tag) => {
    setSelectedTags((prev) => [...prev, tag])
    setInputValue('')
    setHighlightedIndex(-1)
    inputRef.current?.focus()
  }

  const handleTagRemove = (tagId: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag.id !== tagId))
    inputRef.current?.focus()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isDropdownOpen) {
      if (e.key === 'Enter') {
        e.preventDefault()
        handleApply()
      }
      return
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setHighlightedIndex((prev) =>
          prev < filteredTags.length - 1 ? prev + 1 : prev,
        )
        break

      case 'ArrowUp':
        e.preventDefault()
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1))
        break

      case 'Enter':
        e.preventDefault()
        if (highlightedIndex >= 0 && filteredTags[highlightedIndex]) {
          handleTagSelect(filteredTags[highlightedIndex])
        } else {
          handleApply()
        }
        break

      case 'Escape':
        e.preventDefault()
        setIsDropdownOpen(false)
        setHighlightedIndex(-1)
        break

      default:
        break
    }
  }

  const handleApply = () => {
    onApply(selectedTags, inputValue)
    onClose()
  }


  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 backdrop-blur-sm pt-20">
      <div
        ref={modalRef}
        className="w-full max-w-3xl rounded-3xl bg-white/10 backdrop-blur-xl shadow-2xl ring-1 ring-white/20 border border-white/30"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-white/20 px-8 py-6">
          <h2
            id="search-modal-title"
            className="text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent"
          >
            프로젝트 검색
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-3 text-white/60 transition-all duration-300 hover:bg-white/10 hover:text-white hover:scale-110 backdrop-blur-sm"
            aria-label="검색 모달 닫기"
          >
            <FaTimes className="h-6 w-6" />
          </button>
        </div>

        {/* 본문 */}
        <div className="p-8">
          {/* 선택된 태그 */}
          {selectedTags.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-3">
              {selectedTags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border border-white/30 px-4 py-2 text-sm font-medium text-white"
                >
                  <span>{tag.name}</span>
                  <button
                    type="button"
                    onClick={() => handleTagRemove(tag.id)}
                    className="rounded-full p-1 transition-all duration-200 hover:bg-white/20 hover:scale-110"
                    aria-label={`${tag.name} 태그 제거`}
                  >
                    <FaTimes className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* 검색 입력창 */}
          <div className="relative">
            <div className="relative">
              <FaSearch className="absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-white/60" />
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="태그 또는 검색어 입력 (예: Python, React, 실시간 채팅)"
                className="w-full rounded-2xl bg-white/10 backdrop-blur-sm border border-white/30 py-4 pl-14 pr-6 text-base text-white placeholder-white/50 transition-all duration-300 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/30 focus:bg-white/20"
                role="combobox"
                aria-expanded={isDropdownOpen}
                aria-controls="search-dropdown"
                aria-autocomplete="list"
              />
            </div>

            {/* 자동완성 드롭다운 */}
            {isDropdownOpen && (
              <div
                ref={dropdownRef}
                id="search-dropdown"
                className="absolute z-50 mt-3 max-h-80 w-full overflow-y-auto rounded-2xl bg-white/10 backdrop-blur-xl border border-white/30 shadow-2xl ring-1 ring-white/20"
                role="listbox"
              >
                {(['domain', 'tech', 'feature'] as const).map((category) => {
                  const tags = groupedTags[category]
                  if (tags.length === 0) return null

                  return (
                    <div
                      key={category}
                      className="border-b border-white/20 last:border-b-0"
                    >
                      <div className="bg-white/5 backdrop-blur-sm px-6 py-3">
                        <span className="text-xs font-bold uppercase text-white/70 tracking-wider">
                          {categoryLabels[category]}
                        </span>
                      </div>
                      <div className="py-2">
                        {tags.map((tag) => {
                          const globalIndex = filteredTags.findIndex(
                            (t) => t.id === tag.id,
                          )
                          const isHighlighted = globalIndex === highlightedIndex

                          return (
                            <button
                              key={tag.id}
                              type="button"
                              onClick={() => handleTagSelect(tag)}
                              className={`w-full px-6 py-3 text-left text-sm transition-all duration-200 ${
                                isHighlighted
                                  ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-white backdrop-blur-sm'
                                  : 'text-white/80 hover:bg-white/10 hover:text-white'
                              }`}
                              role="option"
                              aria-selected={isHighlighted}
                            >
                              <span className="font-medium">{tag.name}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* 푸터 */}
        <div className="flex items-center justify-end border-t border-white/20 px-8 py-6">
          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-6 py-3 text-sm font-medium text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white backdrop-blur-sm"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-600 hover:scale-105 shadow-lg hover:shadow-blue-500/25"
            >
              적용
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export const SearchModal = React.memo(SearchModalComponent)
