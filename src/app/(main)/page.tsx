'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Image, Input, Card, CardBody, Button, Tabs, Tab, Textarea } from '@heroui/react'
import SwapActiveIcon from '@/public/icons/swap-active.svg'
import { TextIcon, TextActiveIcon, DocumentIcon, DocumentActiveIcon, FaddIcon, MicIcon, ConfigurationToolsIcon, SendIcon, LinkIcon, LinkActiveIcon } from '@/app/components/Icon'
// import SmileyFaceIcon from '@/public/icons/smiley-face.svg'
// import CircleArrowUpIcon from '@/public/icons/circle-arrow-up.svg'


// Extended language list with more options
const allLanguages = [
  "Afrikaans", "Albanian", "Amharic", "Arabic", "Armenian", "Azerbaijani", "Basque", "Belarusian",
  "Bengali", "Bosnian", "Bulgarian", "Catalan", "Cebuano", "Chinese (Simplified)", "Chinese (Traditional)",
  "Croatian", "Czech", "Danish", "Dutch", "English", "Estonian", "Filipino", "Finnish", "French",
  "Galician", "Georgian", "German", "Greek", "Gujarati", "Haitian Creole", "Hausa", "Hawaiian",
  "Hebrew", "Hindi", "Hmong", "Hungarian", "Icelandic", "Igbo", "Indonesian", "Irish", "Italian",
  "Japanese", "Javanese", "Kannada", "Kazakh", "Khmer", "Korean", "Kurdish", "Kyrgyz", "Lao",
  "Latin", "Latvian", "Lithuanian", "Luxembourgish", "Macedonian", "Malagasy", "Malay", "Malayalam",
  "Maltese", "Maori", "Marathi", "Mongolian", "Myanmar (Burmese)", "Nepali", "Norwegian", "Odia",
  "Pashto", "Persian", "Polish", "Portuguese", "Punjabi", "Romanian", "Russian", "Samoan",
  "Scots Gaelic", "Serbian", "Sesotho", "Shona", "Sindhi", "Sinhala", "Slovak", "Slovenian",
  "Somali", "Spanish", "Sundanese", "Swahili", "Swedish", "Tagalog", "Tajik", "Tamil", "Telugu",
  "Thai", "Turkish", "Ukrainian", "Urdu", "Uzbek", "Vietnamese", "Welsh", "Xhosa", "Yiddish", "Yoruba", "Zulu"
];

const languages = ["Detect Language", "French", "Chinese", "English"];
const targetLanguages = ["English", "French", "Thai"];

export default function Home() {
  const [activeTab, setActiveTab] = useState('text')
  const [selectedLang, setSelectedLang] = useState('English')
  const [selectedTargetLang, setSelectedTargetLang] = useState('French')
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false)
  const [showTargetLanguageDropdown, setShowTargetLanguageDropdown] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [targetSearchQuery, setTargetSearchQuery] = useState('')
  const [customLanguages, setCustomLanguages] = useState<string[]>([])
  const [sourceText, setSourceText] = useState('')
  const [targetText, setTargetText] = useState('')
  const [agentInputText, setAgentInputText] = useState('')
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    type: 'user' | 'agent';
    content: string;
    timestamp: Date;
    files?: File[];
  }>>([])
  // const [isAgentTyping, setIsAgentTyping] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // const [showAgentModal, setShowAgentModal] = useState(false)
  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const targetDropdownRef = useRef<HTMLDivElement | null>(null)
  const sourceTextareaRef = useRef<HTMLTextAreaElement>(null)
  const agentTextareaRef = useRef<HTMLTextAreaElement>(null)
  const [files, setFiles] = useState<File[]>([])
  // const [showFileModal, setShowFileModal] = useState(false)
  // const [showFileAddModal, setShowFileAddModal] = useState(false)
  // const [showFileMicModal, setShowFileMicModal] = useState(false)
  // const [showFileConfigurationModal, setShowFileConfigurationModal] = useState(false)

  // Chat history management functions
  const saveChatHistory = useCallback((messages: typeof chatMessages) => {
    try {
      localStorage.setItem('chatHistory', JSON.stringify(messages))
    } catch (error) {
      console.error('Error saving chat history:', error)
    }
  }, [])

  const loadChatHistory = useCallback((): typeof chatMessages => {
    try {
      const saved = localStorage.getItem('chatHistory')
      if (saved) {
        const parsed = JSON.parse(saved)
        // Convert timestamp strings back to Date objects
        return parsed.map((msg: { id: string; type: 'user' | 'agent'; content: string; timestamp: string; files?: File[] }) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }))
      }
    } catch (error) {
      console.error('Error loading chat history:', error)
    }
    return []
  }, [])

  const clearChatHistory = () => {
    setChatMessages([])
    localStorage.removeItem('chatHistory')
  }

  // API service function
  const sendMessageToAPI = async (message: string, files: File[]) => {
    const formData = new FormData()
    formData.append('message', message)
    
    // Add files to form data
    files.forEach((file) => {
      formData.append('file', file)
    })

    try {
      const response = await fetch('https://backend-325383219143.us-central1.run.app/chat', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("----------- data ---------", data)
      return data
    } catch (error) {
      console.error('Error sending message to API:', error)
      throw error
    }
  }

  // const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
  //   e.preventDefault()
  //   const file = e.dataTransfer.files[0]
  //   setFiles([...files, file])
  // }

  // const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
  //   e.preventDefault()
  // }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFiles([...files, file])
    }
  }


  // Filter languages based on search query
  const filteredLanguages = allLanguages.filter(lang =>
    lang.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter target languages based on search query
  const filteredTargetLanguages = allLanguages.filter(lang =>
    lang.toLowerCase().includes(targetSearchQuery.toLowerCase())
  );

  // Add new language to the list
  const addLanguage = (language: string) => {
    if (!languages.includes(language) && !customLanguages.includes(language)) {
      languages[3] = languages[2];
      languages[2] = languages[1];
      languages[1] = language;
      setSelectedLang(language);
    }
    setShowLanguageDropdown(false);
    setSearchQuery('');
  };

  // Add new target language to the list
  const addTargetLanguage = (language: string) => {

    targetLanguages[2] = targetLanguages[1];
    targetLanguages[1] = targetLanguages[0];
    targetLanguages[0] = language;
    setSelectedTargetLang(language);

    setShowTargetLanguageDropdown(false);
    setTargetSearchQuery('');
  };

  // Remove custom language
  const removeLanguage = (language: string) => {
    setCustomLanguages(prev => prev.filter(lang => lang !== language));
    if (selectedLang === language) {
      setSelectedLang('English'); // Reset to default if removed language was selected
    }
  };

  // Get all available languages including custom ones
  const getAllLanguages = () => [...languages, ...customLanguages];

  // Get all available target languages including custom ones
  const getAllTargetLanguages = () => [...targetLanguages];

  // Auto-adjust textarea height
  const adjustTextareaHeight = (textarea: HTMLTextAreaElement) => {
    textarea.style.height = 'auto';
    textarea.style.height = Math.max(textarea.scrollHeight, 160) + 'px'; // 160px = min-h-40
  };

  // Handle text change and auto-adjust height
  const handleSourceTextChange = (value: string) => {
    // Limit text to 2500 characters
    if (value.length <= 2500) {
      setSourceText(value);
      if (sourceTextareaRef.current) {
        adjustTextareaHeight(sourceTextareaRef.current);
      }
    }
  };

  // Handle agent text change
  const handleAgentTextChange = (value: string) => {
    // Limit text to 5000 characters
    if (value.length <= 5000) {
      setAgentInputText(value);
    }
  };

  // Handle click outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false);
      }
      if (targetDropdownRef.current && !targetDropdownRef.current.contains(event.target as Node)) {
        setShowTargetLanguageDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Initialize textarea height
  useEffect(() => {
    if (sourceTextareaRef.current) {
      adjustTextareaHeight(sourceTextareaRef.current);
    }
  }, []);

  // Load chat history on component mount
  useEffect(() => {
    const savedHistory = loadChatHistory();
    if (savedHistory.length > 0) {
      setChatMessages(savedHistory);
    }
  }, [loadChatHistory]);

  // Save chat history whenever messages change
  useEffect(() => {
    if (chatMessages.length > 0) {
      saveChatHistory(chatMessages);
    }
  }, [chatMessages, saveChatHistory]);

  const handleSwapLanguages = () => {
    // Don't swap if "Detect Language" is selected as source
    if (selectedLang === 'Detect Language') {
      return
    }

    // Swap the languages
    setSelectedLang(selectedTargetLang)
    setSelectedTargetLang(selectedLang)
    setTargetText(sourceText)
    setSourceText(targetText)
  }

  // Handle sending a message to the agent
  const handleSendMessage = async () => {
    if (!agentInputText.trim() && files.length === 0) return

    const newMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: agentInputText,
      timestamp: new Date(),
      files: files.length > 0 ? [...files] : undefined
    }

    setChatMessages(prev => [...prev, newMessage])
    setAgentInputText('')
    setFiles([])
    setIsLoading(true)
    setError(null)

    try {
      // Call the API
      const response = await sendMessageToAPI(agentInputText, files)
      
      // Extract message content from the complex response structure
      let messageContent = "I received your message and files. How can I help you further?"
      
      if (response.result) {
        // Check for artifacts first (most recent response)
        if (response.result.artifacts && response.result.artifacts.length > 0) {
          const artifact = response.result.artifacts[0]
          if (artifact.parts && artifact.parts.length > 0) {
            messageContent = artifact.parts
              .filter((part: { kind: string; text: string }) => part.kind === 'text')
              .map((part: { kind: string; text: string }) => part.text)
              .join(' ')
          }
        }
        // Fallback to history if no artifacts
        else if (response.result.history && response.result.history.length > 0) {
          const lastAgentMessage = response.result.history
            .filter((msg: { role: string }) => msg.role === 'agent')
            .pop()
          
          if (lastAgentMessage && lastAgentMessage.parts) {
            messageContent = lastAgentMessage.parts
              .filter((part: { kind: string; text: string }) => part.kind === 'text')
              .map((part: { kind: string; text: string }) => part.text)
              .join(' ')
          }
        }
      }
      
      // Add agent response to chat
      const agentResponse = {
        id: (Date.now() + 1).toString(),
        type: 'agent' as const,
        content: messageContent,
        timestamp: new Date()
      }

      setChatMessages(prev => [...prev, agentResponse])
    } catch (error) {
      console.error('Error sending message:', error)
      setError('Failed to send message. Please try again.')
      
      // Add error message to chat
      const errorResponse = {
        id: (Date.now() + 1).toString(),
        type: 'agent' as const,
        content: "Sorry, I encountered an error processing your request. Please try again.",
        timestamp: new Date()
      }

      setChatMessages(prev => [...prev, errorResponse])
    } finally {
      setIsLoading(false)
    }
  }

  // Simulate agent typing and response
  // const simulateAgentResponse = () => {
  //   setIsAgentTyping(true)

  //   setTimeout(() => {
  //     const agentResponse = {
  //       id: (Date.now() + 1).toString(),
  //       type: 'agent' as const,
  //       content: "I understand your request. I'm here to help you with localization, translation, and other language services. How can I assist you further?",
  //       timestamp: new Date()
  //     }

  //     setChatMessages(prev => [...prev, agentResponse])
  //     setIsAgentTyping(false)
  //   }, 1500)
  // }

  // Handle Enter key press (Shift+Enter for new line, Enter to send)
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className='w-full flex-col md:flex mx-auto md:px-10 px-4'>
      <Tabs aria-label='Options' classNames={{
        tabList: "gap-0 w-full relative rounded-none p-0 border-b-0 px-2 justify-center",
        cursor: "w-full bg-white",
        tab: "max-w-fit px-0 h-12 group-data-[selected=true]:border-b-2 group-data-[selected=true]:border-[var(--color-active-text)]",
        tabContent: "group-data-[selected=true]:text-active-text group-data-[selected=true]:border-b-2 group-data-[selected=true]:border-active-text group-data-[selected=true]:font-bold group-data-[selected=true]:border-b-2 text-sm font-medium leading-[22px]",
      }} variant="underlined" className='border-b-0'>
        <Tab
          key='apps'
          title={
            <div className="flex items-center space-x-2 px-4">
              <span>Apps</span>
            </div>
          }
        >
          <Tabs aria-label='Options' classNames={{
            tabList: "gap-8 w-full relative rounded-none p-0 border-b-0 px-2",
            cursor: "w-full bg-white",
            tab: "max-w-fit px-0 h-12",
            tabContent: "group-data-[selected=true]:text-active-text text-sm font-medium leading-[22px]",
          }} variant="underlined" className='border-b-0'>
            <Tab
              key='translator'
              title={
                <div className="flex items-center space-x-2">
                  <span>Translator</span>
                </div>
              }
            >
              <Tabs aria-label='Options' selectedKey={activeTab}
                onSelectionChange={(key) => setActiveTab(key.toString())} color='primary' className='mt-8' >
                <Tab
                  key='text'
                  title={
                    <div className='flex items-center gap-2'>
                      {activeTab === 'text' ? <TextActiveIcon width={16} height={16} /> : <TextIcon width={16} height={16} />}
                      <span>Text</span>
                    </div>
                  }
                >
                  <div className="w-full mx-auto">
                    <div className="flex justify-between md:justify-start md:grid md:grid-cols-2 text-sm font-medium mb-0.5">
                      <div className="md:flex-nowrap md:flex-1 md:flex space-x-4">
                        {getAllLanguages().map(lang => (
                          <div key={lang} className="flex items-center">
                            <button
                              onClick={() => setSelectedLang(lang)}
                              className={`pb-2 border-b-4 cursor-pointer text-[var(--color-active-text)] ${selectedLang === lang ? "border-[var(--color-active-text] font-bold" : "hidden md:block border-transparent font-normal hover:border-[var(--color-active-text)]"}`}
                            >
                              {lang}
                              {lang === "Detect Language"
                              }
                            </button>
                            {customLanguages.includes(lang) && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeLanguage(lang);
                                }}
                                className="ml-1 text-gray-400 hover:text-red-500 text-xs"
                                title="Remove language"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        ))}

                        {/* Language Dropdown Button */}
                        <div className="relative">
                          <button
                            onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                            className="hidden md:flex items-center gap-1 mt-0.5 pb-0 border-b-4 border-transparent font-normal text-[var(--color-active-text)] cursor-pointer"
                          >
                            <svg
                              className={`w-4 h-4 transition-transform ${showLanguageDropdown ? 'rotate-180' : ''}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>

                          {/* Language Dropdown Menu */}
                          {showLanguageDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50" ref={dropdownRef}>
                              <div className="p-3 border-b border-gray-200">
                                <Input
                                  placeholder="Search languages..."
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  className="w-full"
                                  size="sm"
                                />
                              </div>
                              <div className="max-h-60 overflow-y-auto">
                                {filteredLanguages.map(lang => (
                                  <button
                                    key={lang}
                                    onClick={() => addLanguage(lang)}
                                    className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                                  >
                                    {lang}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div
                        className="flex md:hidden items-center rounded-sm justify-center border-1 border-[var(--color-border-grey)] w-9 bg-[#F0F6FF] cursor-pointer hover:bg-[#E0E6FF] transition-colors"
                        onClick={handleSwapLanguages}
                        title="Swap languages"
                      >
                        <Image
                          src={SwapActiveIcon.src}
                          alt='Swap'
                          width={16}
                          radius='none'
                          className='m-auto'
                        />
                      </div>
                      <div className="md:flex-nowrap md:flex-1 md:flex space-x-4 md:ml-5">
                        {getAllTargetLanguages().map(lang => (
                          <div key={lang} className="flex items-center">
                            <button
                              key={lang} onClick={() => setSelectedTargetLang(lang)}
                              className={`pb-2 border-b-4 cursor-pointer text-[var(--color-active-text)] ${selectedTargetLang === lang ? "border-[var(--color-active-text] font-bold" : "hidden md:block border-transparent font-normal hover:border-[var(--color-active-text)]"}`}
                            >
                              {lang}
                            </button>

                          </div>
                        ))}

                        {/* Target Language Dropdown Button */}
                        <div className="relative">
                          <button
                            onClick={() => setShowTargetLanguageDropdown(!showTargetLanguageDropdown)}
                            className="hidden md:flex items-center gap-1 mt-0.5 pb-0 border-b-4 border-transparent font-normal text-[var(--color-active-text)] cursor-pointer"
                          >

                            <svg
                              className={`w-4 h-4 transition-transform ${showTargetLanguageDropdown ? 'rotate-180' : ''}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>

                          {/* Target Language Dropdown Menu */}
                          {showTargetLanguageDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50" ref={targetDropdownRef}>
                              <div className="p-3 border-b border-gray-200">
                                <Input
                                  placeholder="Search target languages..."
                                  value={targetSearchQuery}
                                  onChange={(e) => setTargetSearchQuery(e.target.value)}
                                  className="w-full"
                                  size="sm"
                                />
                              </div>
                              <div className="max-h-60 overflow-y-auto">
                                {filteredTargetLanguages.map(lang => (
                                  <button
                                    key={lang}
                                    onClick={() => addTargetLanguage(lang)}
                                    className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                                  >
                                    {lang}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:flex overflow-hidden relative">
                      <div className='md:flex-1 min-h-40 border-1 md:border-r-0 pb-5 border-[var(--color-border-grey)] rounded-none relative'>
                        <Textarea
                          ref={sourceTextareaRef}
                          placeholder="Type text, URL or drag and drop files to translate..."
                          classNames={{
                            inputWrapper: "bg-white w-full h-full text-sm resize-none outline-none border-none shadow-none data-[hover=true]:bg-white data-[focus=true]:bg-white"
                          }}
                          value={sourceText}
                          minRows={10}
                          onValueChange={handleSourceTextChange}
                        />
                        <div className={`absolute bottom-3 right-3 text-xs pointer-events-none ${sourceText.length >= 2500 ? 'text-red-500 font-semibold' :
                          sourceText.length >= 2400 ? 'text-orange-500' : 'text-gray-500'
                          }`}>
                          {sourceText.length} / 2,500
                        </div>
                      </div>
                      <div
                        className="hidden md:flex items-center rounded-sm justify-center drop-shadow-md border-1 border-[var(--color-border-grey)] w-9 bg-[#F0F6FF] cursor-pointer hover:bg-[#E0E6FF] transition-colors"
                        onClick={handleSwapLanguages}
                        title="Swap languages"
                      >
                        <Image
                          src={SwapActiveIcon.src}
                          alt='Swap'
                          width={16}
                          radius='none'
                          className='m-auto'
                        />
                      </div>
                      <div className='md:flex-1 text-sm p-2 min-h-40 md:border-l-0 pb-5 border-1 border-[var(--color-border-grey)] rounded-none relative'>
                        {/* {<Textarea
                      ref={targetTextareaRef}
                      placeholder=""
                      classNames={{
                        inputWrapper: "bg-white w-full h-full text-sm outline-none border-none shadow-none data-[hover=true]:bg-white data-[focus=true]:bg-white"
                      }}
                      value={targetText}
                      minRows={10}
                      onValueChange={setTargetText}
                      
                    />} */}
                        {targetText}
                      </div>
                    </div>

                  </div>
                </Tab>
                <Tab
                  key='file'
                  title={
                    <div className='flex items-center gap-2'>
                      {activeTab === 'file' ? <DocumentActiveIcon width={16} height={16} /> : <DocumentIcon width={16} height={16} />}
                      <span>File</span>
                    </div>
                  }
                  isDisabled={true}
                >
                  <div className="w-full mx-auto p-6 text-sm text-gray-500">File tab content goes here.</div>
                </Tab>
                <Tab
                  key='web'
                  title={
                    <div className='flex items-center gap-2'>
                      {activeTab === 'web' ? <LinkActiveIcon width={16} height={16} /> : <LinkIcon width={16} height={16} />}
                      <span>Web</span>
                    </div>
                  }
                  isDisabled={true}
                >
                  <div className="w-full mx-auto p-6 text-sm text-gray-500">Web tab content goes here.</div>
                </Tab>
              </Tabs>
            </Tab>
            <Tab
              key='transcriber'
              title={
                <div className="flex items-center space-x-2">
                  <span>Transcriber</span>
                </div>
              }

            >
              <div className="w-full mt-8 mx-auto p-6 text-sm text-gray-500">Transcriber tab content goes here.</div>
            </Tab>

          </Tabs>
        </Tab>
        <Tab
          key='agents'
          title={
            <div className="flex items-center space-x-2 px-4">
              <span>Agents</span>
            </div>
          }
        >

          <div className="w-full h-[calc(100vh)] flex flex-col mx-auto">
            {/* Chat Messages Area */}
            <div className={`overflow-y-auto p-4 space-y-4 ${chatMessages.length === 0 ? 'flex-0' : 'flex-1'}`}>
              {chatMessages.length === 0 ? (
                <div className="flex flex-col items-center justify-start h-full text-center">
                  {/* <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">How can I help you today?</h3>
                  <p className="text-gray-500">Ask me anything about localization, translation, or language services.</p> */}
                </div>
              ) : (
                chatMessages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-lg px-4 py-3 ${message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                      }`}>
                      <div className="whitespace-pre-wrap">{message.content}</div>
                      {message.files && message.files.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {message.files.map((file, index) => (
                            <div key={index} className="text-xs opacity-75 flex items-center gap-1">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                              </svg>
                              {file.name}
                            </div>
                          ))}
                        </div>
                      )}
                      <div className={`text-xs mt-1 ${message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Error Display */}
            {error && (
              <div className="w-full max-w-2xl mx-auto px-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
                  {error}
                </div>
              </div>
            )}

            {/* Chat Controls */}
            {chatMessages.length > 0 && (
              <div className="w-full max-w-2xl mx-auto px-4 mb-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    {chatMessages.length} message{chatMessages.length !== 1 ? 's' : ''}
                  </span>
                  <button
                    onClick={clearChatHistory}
                    className="text-sm text-red-500 hover:text-red-700 px-3 py-1 rounded-md hover:bg-red-50 transition-colors"
                  >
                    Clear Chat
                  </button>
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="w-full max-w-2xl border-t border-gray-200 p-4 mx-auto mt-3">
              <div className="relative">
                <Card shadow="sm" className="border-1 border-gray-300">
                  <CardBody className="p-0">
                    <div className="flex flex-col gap-3 p-4">
                      {/* File Drop Area */}
                      {files.length > 0 && (
                        <div className="flex flex-wrap gap-2 p-2 bg-blue-50 rounded-lg">
                          {files.map((file, index) => (
                            <div key={index} className="flex items-center gap-2 bg-white px-3 py-1 rounded-full text-sm border">
                              <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                              </svg>
                              <span className="text-gray-700">{file.name}</span>
                              <button
                                onClick={() => setFiles(files.filter((_, i) => i !== index))}
                                className="text-gray-400 hover:text-red-500"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Text Input */}
                      <div className="relative">
                        <Textarea
                          ref={agentTextareaRef}
                          placeholder="Consult with agent. You can drag and drop work or reference files."
                          classNames={{
                            inputWrapper: "bg-white w-full h-24 overflow-y-auto mb-8 text-sm resize-none outline-none border-none shadow-none data-[hover=true]:bg-white data-[focus=true]:bg-white pr-4"
                          }}
                          value={agentInputText}
                          onValueChange={handleAgentTextChange}
                          onKeyDown={handleKeyPress}
                        />
                        {/* <div className="absolute bottom-2 right-2 flex items-center gap-2">
                          <div className={`text-xs ${agentInputText.length >= 5000 ? 'text-red-500 font-semibold' :
                            agentInputText.length >= 4500 ? 'text-orange-500' : 'text-gray-400'
                            }`}>
                            {agentInputText.length}/5,000
                          </div>
                        </div> */}
                      </div>
                    </div>
                  </CardBody>
                </Card>

                {/* Action Buttons */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1">
                  <input
                    type="file"
                    className="hidden"
                    multiple
                    id="fileUpload"
                    onChange={handleFileChange}
                  />
                  <label htmlFor="fileUpload" className="w-8 h-8 cursor-pointer hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
                    <FaddIcon width={20} height={20} />
                  </label>
                  <button disabled={true} className="w-8 h-8 cursor-pointer hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
                    <MicIcon width={20} height={20} />
                  </button>
                  <button disabled={true} className="w-8 h-8 cursor-pointer hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
                    <ConfigurationToolsIcon width={20} height={20} />
                  </button>
                </div>

                <button
                  className="absolute bottom-3 right-3 w-8 h-8 cursor-pointer hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={(!agentInputText.trim() && files.length === 0) || isLoading}
                  onClick={handleSendMessage}
                >
                  <SendIcon width={20} height={20} />
                </button>
              </div>
              <div className="flex gap-3 w-100 mt-2">
                <Button
                  variant="bordered"
                  className="flex-1 w-24 h-9 px-6 py-1 rounded-md cursor-pointer border-active-text text-xs border-1 text-active-text hover:bg-blue-50"
                >
                  Import from Figma
                </Button>
                <Button
                  variant="bordered"
                  className="flex-1 w-20 h-9 px-6 py-1 rounded-md cursor-pointer border-active-text text-xs border-1 text-active-text hover:bg-blue-50"
                >
                  Import from Github
                </Button>
                <Button
                  variant="bordered"
                  className="flex-1 w-20 h-9 px-6 py-1 rounded-md cursor-pointer border-active-text text-xs border-1 text-active-text hover:bg-blue-50"
                >
                  Import from Drive
                </Button>
              </div>

              <div className="mb-6 mt-2">
                <p className="text-text-lg text-sm mb-4">Or select a solution that you prefer...</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {/* First row */}
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Text
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Document
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Voice
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Multimedia
                  </Button>

                  {/* Second row */}
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Website
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Software
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    E-learning
                  </Button>
                  <div></div> {/* Empty space for grid alignment */}

                  {/* Third row */}
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Rate Card
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Team & Availability
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Customer Support
                  </Button>
                  <Button
                    variant="flat"
                    className="h-9 px-4 py-2 cursor-pointer text-xs hover:bg-blue-50 bg-light-blue text-active-text"
                  >
                    Careers & Partnerships
                  </Button>
                </div>
              </div>
            </div>

          </div>

        </Tab>
      </Tabs>


      {/* Agent Modal Dialog */}
      {/* {showAgentModal && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-lg shadow-2xl border border-gray-200 w-110 max-w-md">
          
          <div className="absolute top-0 right-0 border-b border-gray-200">

            <Button
              onPress={() => setShowAgentModal(false)}
              className="text-gray-500 hover:text-gray-700 text-xl font-bold"
              variant="light"
              radius="none"
              size="sm"
              color="primary"
              isIconOnly
            >
              ×
            </Button>
          </div>

          
          <div className="p-4">
            <h2 className="text-mgl font-bold mt-4 mb-3 text-center text-text-lg">How can I assist you with localization?</h2>
            <div className="relative mb-4">
              <Textarea
                value={agentInputText}
                onValueChange={(e) => setAgentInputText(e)}
                minRows={7}
                placeholder="You can drag and drop work or reference files."
                maxLength={5000}
                classNames={{
                  inputWrapper: "bg-white px-2 w-full h-full text-sm rounded-sm resize-none outline-none border-1 border-[var(--color-active-text)] shadow-md data-[hover=true]:bg-white data-[focus=true]:bg-white",
                  input: "text-sm",
                }}
              />

              
              <div className="absolute bottom-2 left-2 cursor-pointer">
                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a3 3 0 00-3 3v4a5 5 0 0010 0V7a1 1 0 112 0v4a7 7 0 11-14 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z" clipRule="evenodd" />
                </svg>
              </div>

              
              <div className="absolute bottom-2 right-2 flex items-center gap-2">
                <span className="text-xs text-text-limit">{agentInputText.length}/5,000</span>
                <button className="text-blue-500 hover:text-blue-600 cursor-pointer">
                  <Image src={CircleArrowUpIcon.src} alt='Circle Arrow Up' width={24} height={24} className='w-6 h-6' />
                </button>
              </div>
            </div>

            
            <div className="flex gap-2">
              <Button
                className="flex-1 bg-bg-translate cursor-pointer hover:bg-green-500 hover:text-white text-text-translate font-medium py-2 px-3 rounded-full transition-colors text-sm"
              >
                Translate
              </Button>
              <Button
                className="flex-1 bg-bg-transcribe cursor-pointer hover:bg-yellow-500 hover:text-white text-text-transcribe font-medium py-2 px-3 rounded-full transition-colors text-sm"
              >
                Transcribe
              </Button>
              <Button
                className="flex-1 bg-bg-convert cursor-pointer hover:bg-purple-500 hover:text-white text-text-convert font-medium py-2 px-3 rounded-full transition-colors text-sm"
              >
                Convert file
              </Button>
            </div>
          </div>
        </div>
      )} */}

      {/* Cat Illustration */}
      <div className="flex justify-center mt-8 mb-20">
        <Image
          src="/images/cat.png"
          alt="Cute cartoon cat"
          width={120}
          height={120}
          className="w-24 h-24"
        />
      </div>

      {/* Floating Talk with Agent Button */}
      {/* <div className="fixed bottom-6 right-6 z-50">
        <Button
          onPress={() => setShowAgentModal(true)}
          className="bg-gradient-to-r from-blue-500 to-teal-500 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          size="md"
          variant="flat"
        >
          <Image src={SmileyFaceIcon.src} alt='Smiley Face' width={16} height={16} className='w-6 h-6' />
          <span className="text-sm font-normal">Talk with Agent</span>
        </Button>
      </div> */}

    </div>
  )
}
