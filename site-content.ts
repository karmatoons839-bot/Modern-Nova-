import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type ContentField = { key: string; label: string; group: string; kind: "text" | "long"; def: string };

/** Whitelisted site text the admin can edit. Defaults match the current tool set. */
export const CONTENT_FIELDS: ContentField[] = [
  { group: "Header", key: "header.brand", label: "Brand name", kind: "text", def: "" },
  { group: "Header", key: "header.tagline", label: "Tagline", kind: "text", def: "" },

  { group: "Home — Top", key: "home.badge", label: "Small badge", kind: "text", def: "Modern Nova AI" },
  { group: "Home — Top", key: "home.title", label: "Main heading", kind: "long", def: "Tell your story. We give it a voice and bring it to life." },
  { group: "Home — Top", key: "home.subtitle", label: "Sub heading", kind: "long", def: "One studio for creators — scripts, multi-character voice-overs, story videos and sound effects." },
  { group: "Home — Top", key: "home.cta", label: "Button text", kind: "text", def: "EXPLORE TOOL" },

  { group: "Home — About", key: "home.about_title", label: "Heading", kind: "text", def: "What is Modern Nova AI?" },
  { group: "Home — About", key: "home.about_text", label: "Text", kind: "long", def: "Modern Nova AI helps creators write scripts, make multi-character voice-overs, turn stories into videos and create sound effects. It is made for storytellers, video creators, teachers and anyone who wants to turn an idea into finished audio and video content in one place. The site works in English and Hinglish." },

  { group: "Home — Tools", key: "home.tools_title", label: "Heading", kind: "text", def: "Creative Tools" },
  { group: "Home — Tools", key: "home.tools_text", label: "Text", kind: "long", def: "Use the tools together: write a story, give every character a voice, turn it into a video and add sound effects." },
  { group: "Home — Tools", key: "home.f1_title", label: "Card 1 title", kind: "text", def: "Script Studio" },
  { group: "Home — Tools", key: "home.f1_text", label: "Card 1 text", kind: "long", def: "Give your script a title and brief, choose a language, type and duration, then create an original script ready for Voice Studio." },
  { group: "Home — Tools", key: "home.f2_title", label: "Card 2 title", kind: "text", def: "Voice Studio" },
  { group: "Home — Tools", key: "home.f2_text", label: "Card 2 text", kind: "long", def: "Paste a story and the AI voice generator detects each character, lets you lock one emotion per line and voices every role from a library of 400 voice profiles filtered by age, gender and style. Download the result as MP3 or WAV." },
  { group: "Home — Tools", key: "home.f3_title", label: "Card 3 title", kind: "text", def: "Script to Video" },
  { group: "Home — Tools", key: "home.f3_text", label: "Card 3 text", kind: "long", def: "Turn a script into scenes, character visuals, voice-over and one finished MP4 video." },
  { group: "Home — Tools", key: "home.f4_title", label: "Card 4 title", kind: "text", def: "SFX & Music" },
  { group: "Home — Tools", key: "home.f4_text", label: "Card 4 text", kind: "long", def: "Create sound effects and manage or generate background music for your projects." },

  { group: "Home — Steps", key: "home.steps_title", label: "Heading", kind: "text", def: "How Modern Nova AI works" },
  { group: "Home — Steps", key: "home.s1_title", label: "Step 1 title", kind: "text", def: "Sign in" },
  { group: "Home — Steps", key: "home.s1_text", label: "Step 1 text", kind: "long", def: "Create a free account with Google or email. New accounts start with free credits." },
  { group: "Home — Steps", key: "home.s2_title", label: "Step 2 title", kind: "text", def: "Pick a tool" },
  { group: "Home — Steps", key: "home.s2_text", label: "Step 2 text", kind: "long", def: "Choose Script Studio, Voice Studio, Script to Video or an audio tool." },
  { group: "Home — Steps", key: "home.s3_title", label: "Step 3 title", kind: "text", def: "Generate and download" },
  { group: "Home — Steps", key: "home.s3_text", label: "Step 3 text", kind: "long", def: "The AI creates your content. Finished work is saved in your History to download anytime." },

  { group: "Tools page", key: "tools.title", label: "Heading", kind: "text", def: "Choose a tool" },
  { group: "Tools page", key: "tools.subtitle", label: "Sub heading", kind: "text", def: "Choose the tool you need for scripts, voices, video or sound." },
  { group: "Tools page", key: "tools.t1_title", label: "Script Studio card title", kind: "text", def: "Script Studio" },
  { group: "Tools page", key: "tools.t1_text", label: "Script Studio card text", kind: "long", def: "Original horror and moral scripts, with your brief, language and duration." },
  { group: "Tools page", key: "tools.t2_title", label: "Voice Studio card title", kind: "text", def: "Voice Studio" },
  { group: "Tools page", key: "tools.t2_text", label: "Voice Studio card text", kind: "long", def: "Analyze a story, assign character voices and generate a complete voice-over." },
  { group: "Tools page", key: "tools.t3_title", label: "Script to Video card title", kind: "text", def: "Script to Video" },
  { group: "Tools page", key: "tools.t3_text", label: "Script to Video card text", kind: "long", def: "Turn your script into a full story video with scenes, characters and voice-over." },
  { group: "Tools page", key: "tools.t4_title", label: "SFX Maker card title", kind: "text", def: "SFX Maker" },
  { group: "Tools page", key: "tools.t4_text", label: "SFX Maker card text", kind: "long", def: "Create custom sound effects and edit them into a project timeline." },
  { group: "Tools page", key: "tools.t5_title", label: "Music Studio card title", kind: "text", def: "Music Studio" },
  { group: "Tools page", key: "tools.t5_text", label: "Music Studio card text", kind: "long", def: "Upload music, manage a searchable library and generate background music when configured." },
];

export const CONTENT_KEYS = new Set(CONTENT_FIELDS.map((f) => f.key));
const DEFAULTS = Object.fromEntries(CONTENT_FIELDS.map((f) => [f.key, f.def]));

export const SITE_CONTENT_QK = ["site-content"] as const;

export function useSiteContentMap() {
  return useQuery({
    queryKey: SITE_CONTENT_QK,
    staleTime: 60_000,
    queryFn: async () => {
      const { data } = await supabase.from("site_content").select("key, value");
      return Object.fromEntries((data ?? []).map((r) => [r.key, r.value])) as Record<string, string>;
    },
  });
}

/** Returns a getter: published value if set, else the given fallback, else the registry default. */
export function useSiteContent() {
  const { data } = useSiteContentMap();
  return (key: string, fallback?: string) => {
    const v = data?.[key];
    return v && v.length ? v : fallback ?? DEFAULTS[key] ?? "";
  };
}
