<template>
  <!-- Success replaces the form rather than firing a toast and resetting. A
       toast is gone in five seconds; someone who looked away has no way to tell
       whether the message sent. -->
  <div
    v-if="sent"
    class="flex flex-col items-start gap-3 rounded-lg border border-green/40 bg-green/10 p-6"
  >
    <div class="flex items-center gap-2 text-green">
      <MailCheck class="h-5 w-5" />
      <p class="font-rounded font-bold">Message sent</p>
    </div>
    <p class="text-sm text-subtext1">
      Thanks for reaching out. It's on its way to my inbox.
    </p>
    <button
      type="button"
      class="rounded-md text-sm font-medium text-mauve underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-mauve focus-visible:outline-none"
      @click="sent = false"
    >
      Send another
    </button>
  </div>

  <form v-else class="grid gap-4" @submit="onSubmit">
    <FormField v-slot="{ componentField }" name="name">
      <FormItem>
        <FormLabel>Name</FormLabel>
        <FormControl>
          <Input
            type="text"
            placeholder="Jane Smith"
            autocomplete="name"
            v-bind="componentField"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <FormField v-slot="{ componentField }" name="email">
      <FormItem>
        <FormLabel>Email</FormLabel>
        <FormControl>
          <Input
            type="email"
            placeholder="jane@example.com"
            autocomplete="email"
            v-bind="componentField"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <FormField v-slot="{ componentField }" name="message">
      <FormItem>
        <FormLabel>Message</FormLabel>
        <FormControl>
          <Textarea
            placeholder="What are you working on?"
            autocomplete="off"
            v-bind="componentField"
            class="min-h-[120px]"
          />
        </FormControl>
        <div class="flex items-start justify-between gap-4">
          <FormMessage />
          <!-- Counter only appears near the ceiling. Shown from the first
               keystroke it reads as a demand for length rather than a limit. -->
          <p
            v-if="showCounter"
            :class="[
              'ml-auto shrink-0 text-xs tabular-nums',
              overLimit ? 'text-red' : 'text-subtext0',
            ]"
          >
            {{ messageLength }} / {{ MESSAGE_MAX_LENGTH }}
          </p>
        </div>
      </FormItem>
    </FormField>

    <Button type="submit" variant="mauve" :disabled="isSubmitting">
      <Loader2 v-if="isSubmitting" class="mr-2 h-4 w-4 animate-spin" />
      <Mail v-else class="mr-2 h-4 w-4" />
      {{ isSubmitting ? 'Sending...' : 'Send message' }}
    </Button>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { Loader2, Mail, MailCheck } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast/use-toast'
import { contactSchema, MESSAGE_MAX_LENGTH } from '~~/shared/contact-schema'

const { toast } = useToast()

const { handleSubmit, isSubmitting, resetForm, values } = useForm({
  validationSchema: toTypedSchema(contactSchema),
  initialValues: {
    name: '',
    email: '',
    message: '',
  },
})

const sent = ref(false)

const messageLength = computed(() => values.message?.length ?? 0)
const showCounter = computed(() => messageLength.value > MESSAGE_MAX_LENGTH / 2)
const overLimit = computed(() => messageLength.value > MESSAGE_MAX_LENGTH)

const onSubmit = handleSubmit(async formValues => {
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: formValues,
    })

    resetForm()
    sent.value = true
  } catch (error) {
    console.error('Error during submission action:', error)
    // The failure path keeps the toast: the form stays on screen with the
    // user's text intact, so there's nothing to replace.
    toast({
      title: 'Submission Error',
      description: 'Failed to send your message. Please try again later.',
      variant: 'destructive',
    })
  }
})
</script>
