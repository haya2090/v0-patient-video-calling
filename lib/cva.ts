import { cn } from "./utils"

type ClassValue = string | number | boolean | undefined | null
type ClassArray = ClassValue[]
type ClassDictionary = Record<string, any>
type ClassProp = ClassValue | ClassArray | ClassDictionary

export type VariantProps<T extends (...args: any) => any> = Omit<Parameters<T>[0], "class" | "className">

interface CVAConfig {
  base?: string
  variants?: Record<string, Record<string, string>>
  compoundVariants?: Array<Record<string, any> & { class: string }>
  defaultVariants?: Record<string, string>
}

export function cva(config: CVAConfig | string, options?: CVAConfig) {
  const baseClass = typeof config === "string" ? config : config.base || ""
  const variants = typeof config === "string" ? options?.variants : config.variants
  const compoundVariants = typeof config === "string" ? options?.compoundVariants : config.compoundVariants
  const defaultVariants = typeof config === "string" ? options?.defaultVariants : config.defaultVariants

  return (props?: Record<string, any> & { class?: string; className?: string }) => {
    const classes: string[] = [baseClass]

    if (!props) {
      return cn(...classes)
    }

    // Apply variant classes
    if (variants) {
      Object.keys(variants).forEach((variantKey) => {
        const variantValue = props[variantKey] ?? defaultVariants?.[variantKey]
        if (variantValue && variants[variantKey]?.[variantValue]) {
          classes.push(variants[variantKey][variantValue])
        }
      })
    }

    // Apply compound variants
    if (compoundVariants) {
      compoundVariants.forEach((compound) => {
        const { class: compoundClass, ...conditions } = compound
        const matches = Object.keys(conditions).every((key) => {
          const value = props[key] ?? defaultVariants?.[key]
          return value === conditions[key]
        })
        if (matches) {
          classes.push(compoundClass)
        }
      })
    }

    // Add custom class/className
    if (props.class) classes.push(props.class)
    if (props.className) classes.push(props.className)

    return cn(...classes)
  }
}
