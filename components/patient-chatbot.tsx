"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, X, Send, Loader2, Paperclip, FileText, ImageIcon } from "@/components/icons"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
}

export function PatientChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachedFiles((prev) => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const getResponse = (userMessage: string, files: File[]): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Report analysis
    if (files.length > 0) {
      return `I can see you've uploaded ${files.length} file(s): ${files.map((f) => f.name).join(", ")}.\n\nFor detailed medical report analysis, please consult with your healthcare provider. I can help you:\n\n• Find specialists in Mumbai\n• Book appointments through our platform\n• Understand general health information\n• Navigate our disease detection tools\n\nWould you like me to recommend hospitals or specialists in Mumbai?`
    }

    // Disease detection
    if (lowerMessage.includes("disease") || lowerMessage.includes("detect") || lowerMessage.includes("symptom")) {
      return "You can use our Disease Detection feature to analyze symptoms and get insights. Visit the 'Disease Detection' page from the menu. After analysis, I can recommend top hospitals and specialists in Mumbai based on your needs."
    }

    // Hospital recommendations
    if (lowerMessage.includes("hospital") || lowerMessage.includes("doctor") || lowerMessage.includes("specialist")) {
      return "Here are some top hospitals in Mumbai:\n\n• Lilavati Hospital (Multi-specialty, Bandra)\n• Kokilaben Dhirubhai Ambani Hospital (Andheri)\n• Breach Candy Hospital (South Mumbai)\n• Hinduja Hospital (Mahim)\n• Jaslok Hospital (South Mumbai)\n• Nanavati Hospital (Vile Parle)\n\nWould you like more information about any specific hospital or specialty?"
    }

    // Video call
    if (lowerMessage.includes("video") || lowerMessage.includes("call") || lowerMessage.includes("connect")) {
      return "You can connect with other patients through our Video Call feature. Visit the 'Video Call' page to see available patients and start a conversation. It's a great way to share experiences and support each other!"
    }

    // Reports
    if (lowerMessage.includes("report") || lowerMessage.includes("upload")) {
      return "You can upload and manage your medical reports in the 'Reports' section. This helps you keep all your health documents organized in one place. You can also share them with healthcare providers during consultations."
    }

    // Insurance
    if (lowerMessage.includes("insurance") || lowerMessage.includes("coverage")) {
      return "Check out our Insurance section to explore health insurance options, understand your coverage, and find plans that suit your needs. We provide information about various insurance providers and their offerings."
    }

    // General greeting
    if (
      lowerMessage.includes("hello") ||
      lowerMessage.includes("hi") ||
      lowerMessage.includes("hey") ||
      lowerMessage.includes("help")
    ) {
      return "Hello! I'm your patient assistant. I can help you with:\n\n• Disease detection and symptom analysis\n• Finding hospitals and doctors in Mumbai\n• Uploading and managing medical reports\n• Connecting with other patients via video\n• Health news and guidance\n• Insurance information\n\nWhat would you like to know more about?"
    }

    // Default response
    return "I'm here to help you navigate our healthcare platform. You can ask me about:\n\n• Disease detection\n• Hospital recommendations in Mumbai\n• Uploading reports\n• Video consultations\n• Health insurance\n• General health guidance\n\nHow can I assist you today?"
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() && attachedFiles.length === 0) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input || `Uploaded ${attachedFiles.length} file(s)`,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate processing delay
    setTimeout(() => {
      const response = getResponse(input, attachedFiles)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
      setAttachedFiles([])
    }, 1000)
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="sr-only">Open patient assistant</span>
        </Button>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl flex flex-col z-50 border-2">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <div>
                <h3 className="font-semibold">Patient Assistant</h3>
                <p className="text-xs opacity-90">Upload reports & get insights</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="hover:bg-primary-foreground/20 text-primary-foreground"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <MessageCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm font-medium">Hello! I'm your patient assistant.</p>
                  <p className="text-xs mt-1">Ask me anything or upload medical reports for analysis.</p>
                </div>
              )}
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg px-4 py-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Attached Files */}
          {attachedFiles.length > 0 && (
            <div className="px-4 py-2 border-t bg-muted/50">
              <div className="flex flex-wrap gap-2">
                {attachedFiles.map((file, index) => (
                  <div key={index} className="flex items-center gap-2 bg-background rounded px-2 py-1 text-xs">
                    {file.type.startsWith("image/") ? (
                      <ImageIcon className="h-3 w-3" />
                    ) : (
                      <FileText className="h-3 w-3" />
                    )}
                    <span className="max-w-[100px] truncate">{file.name}</span>
                    <button onClick={() => removeFile(index)} className="hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Input Form */}
          <form onSubmit={onSubmit} className="p-4 border-t">
            <div className="flex gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf,.doc,.docx"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
              >
                <Paperclip className="h-4 w-4" />
              </Button>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type or upload report..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading || (!input.trim() && attachedFiles.length === 0)}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </Card>
      )}
    </>
  )
}
