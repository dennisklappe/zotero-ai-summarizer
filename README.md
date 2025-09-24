# Zotero AI Summarizer

A Zotero plugin that adds AI-powered article summarization using OpenAI's GPT models.

## Features

- **AI-Powered Summarization**: Generate summaries of your research articles
- **Multiple Summary Styles**: Choose from default summary, bullet points, academic abstract, or key quotes
- **Easy Access**: Adds an AI icon to the right sidebar next to the notes icon
- **PDF Text Extraction**: automatically extracts text from PDF attachments
- **Customizable**: Configure your OpenAI API key in preferences

![Zotero AI Summarizer Screenshot](images/screenshot.png)

## Installation

1. Download the latest `zotero-ai-summarizer.xpi` file from the releases
2. In Zotero, go to Tools → Plugins
3. Click the gear icon → Install Add-on From File
4. Select the downloaded `.xpi` file
5. Restart Zotero

## Configuration

1. Get an OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. In Zotero, go to Edit → Settings → Advanced → Config Editor
3. Search for `extensions.zotero.extensions.zotero-ai-summarizer.openai-api-key`
4. Double-click and enter your API key

## Usage

1. Select an item in your Zotero library that has a PDF attachment
2. Click the AI icon in the right sidebar (next to the notes icon)
3. Choose your preferred summary style from the dropdown
4. Click "Generate Summary"
5. Wait for the AI to process and display the summary

## Summary Styles

- **Default Summary**: A concise 3-4 sentence summary
- **Bullet Points**: Main findings, methodology, and conclusions in bullet format
- **Academic Abstract**: Structured abstract with background, methods, results, and conclusions
- **Key Quotes**: Extracts 5-7 significant quotes directly from the article

## Building from Source

```bash
npm install
npm run build
npm run package
```

## Requirements

- Zotero 6.0 or higher
- OpenAI API key
- Internet connection

## License

MIT License